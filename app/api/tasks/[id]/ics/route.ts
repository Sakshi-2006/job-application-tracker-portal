import { and, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { applications, tasks } from '@/lib/db/schema'
import { buildTaskIcs } from '@/lib/ics'
import { getCurrentUser } from '@/lib/session'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return new Response('Unauthorized', { status: 401 })

  const { id } = await params
  const [row] = await db
    .select({ task: tasks, roleTitle: applications.roleTitle })
    .from(tasks)
    .innerJoin(applications, eq(applications.id, tasks.applicationId))
    .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)))
    .limit(1)

  if (!row) return new Response('Not found', { status: 404 })

  const ics = buildTaskIcs({
    id: row.task.id,
    title: row.task.title,
    dueAt: row.task.dueAt,
    description: `Follow-up for ${row.roleTitle}`,
  })

  return new Response(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${row.task.id}.ics"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
