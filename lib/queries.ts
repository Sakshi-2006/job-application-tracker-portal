import { and, asc, desc, eq, lt } from 'drizzle-orm'
import { db } from '@/lib/db'
import { applications, companies, contacts, documents, notes, tasks } from '@/lib/db/schema'
import { isStage, STAGES, type Stage } from '@/lib/stages'

const WEEKS_IN_REPORT = 8
const DAY_MS = 86_400_000

export async function getBoardData(userId: string) {
  const [apps, companyRows, openTasks] = await Promise.all([
    db
      .select()
      .from(applications)
      .where(eq(applications.userId, userId))
      .orderBy(desc(applications.updatedAt)),
    db
      .select({ id: companies.id, name: companies.name })
      .from(companies)
      .where(eq(companies.userId, userId)),
    db
      .select()
      .from(tasks)
      .where(and(eq(tasks.userId, userId), eq(tasks.done, false)))
      .orderBy(asc(tasks.dueAt)),
  ])

  const companyNames = new Map(companyRows.map((company) => [company.id, company.name]))
  const nextTaskByApplication = new Map<string, (typeof openTasks)[number]>()
  for (const task of openTasks) {
    if (!nextTaskByApplication.has(task.applicationId)) {
      nextTaskByApplication.set(task.applicationId, task)
    }
  }

  return apps.map((application) => ({
    ...application,
    companyName: application.companyId
      ? (companyNames.get(application.companyId) ?? 'Unknown company')
      : 'No company',
    nextTask: nextTaskByApplication.get(application.id) ?? null,
  }))
}

export type BoardApplication = Awaited<ReturnType<typeof getBoardData>>[number]

export async function getApplicationDetail(userId: string, applicationId: string) {
  const [application] = await db
    .select()
    .from(applications)
    .where(and(eq(applications.id, applicationId), eq(applications.userId, userId)))
    .limit(1)

  if (!application) return null

  const company = application.companyId
    ? ((
        await db
          .select()
          .from(companies)
          .where(and(eq(companies.id, application.companyId), eq(companies.userId, userId)))
          .limit(1)
      )[0] ?? null)
    : null

  const [applicationTasks, applicationNotes, applicationDocuments, companyContacts] =
    await Promise.all([
      db
        .select()
        .from(tasks)
        .where(and(eq(tasks.applicationId, applicationId), eq(tasks.userId, userId)))
        .orderBy(asc(tasks.dueAt)),
      db
        .select()
        .from(notes)
        .where(and(eq(notes.applicationId, applicationId), eq(notes.userId, userId)))
        .orderBy(desc(notes.createdAt)),
      db
        .select()
        .from(documents)
        .where(and(eq(documents.applicationId, applicationId), eq(documents.userId, userId)))
        .orderBy(desc(documents.createdAt)),
      application.companyId
        ? db
            .select()
            .from(contacts)
            .where(and(eq(contacts.companyId, application.companyId), eq(contacts.userId, userId)))
            .orderBy(asc(contacts.name))
        : Promise.resolve([]),
    ])

  return {
    application,
    company,
    tasks: applicationTasks,
    notes: applicationNotes,
    documents: applicationDocuments,
    contacts: companyContacts,
  }
}

function startOfUtcWeek(date: Date) {
  const day = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
  const daysSinceMonday = (day.getUTCDay() + 6) % 7
  return new Date(day.getTime() - daysSinceMonday * DAY_MS)
}

export async function getReportData(userId: string, now: Date = new Date()) {
  const [rows, overdueTasks] = await Promise.all([
    db
      .select({
        stage: applications.stage,
        createdAt: applications.createdAt,
        skills: applications.skills,
      })
      .from(applications)
      .where(eq(applications.userId, userId)),
    db
      .select({ id: tasks.id })
      .from(tasks)
      .where(and(eq(tasks.userId, userId), eq(tasks.done, false), lt(tasks.dueAt, now))),
  ])

  const stageCounts = Object.fromEntries(STAGES.map((stage) => [stage, 0])) as Record<Stage, number>
  const skillCounts = new Map<string, number>()

  for (const row of rows) {
    if (isStage(row.stage)) stageCounts[row.stage] += 1
    for (const skill of row.skills) {
      skillCounts.set(skill, (skillCounts.get(skill) ?? 0) + 1)
    }
  }

  const appliedCount =
    stageCounts.APPLIED + stageCounts.INTERVIEW + stageCounts.OFFER + stageCounts.REJECTED
  const responseCount = stageCounts.INTERVIEW + stageCounts.OFFER

  const currentWeekStart = startOfUtcWeek(now)
  const weeks = Array.from({ length: WEEKS_IN_REPORT }, (_, index) => {
    const start = new Date(currentWeekStart.getTime() + (index - (WEEKS_IN_REPORT - 1)) * 7 * DAY_MS)
    return { start, count: 0 }
  })

  for (const row of rows) {
    const week = weeks.find(
      (candidate) =>
        row.createdAt >= candidate.start &&
        row.createdAt.getTime() < candidate.start.getTime() + 7 * DAY_MS,
    )
    if (week) week.count += 1
  }

  const weekLabelFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })

  return {
    total: rows.length,
    stageCounts,
    appliedCount,
    responseRate: appliedCount === 0 ? 0 : Math.round((responseCount / appliedCount) * 100),
    overdueCount: overdueTasks.length,
    weeks: weeks.map((week) => ({ label: weekLabelFormatter.format(week.start), count: week.count })),
    topSkills: [...skillCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([skill, count]) => ({ skill, count })),
  }
}

export type ReportData = Awaited<ReturnType<typeof getReportData>>
