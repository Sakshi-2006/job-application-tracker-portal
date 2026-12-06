'use server'

import { randomUUID } from 'node:crypto'
import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { findOrCreateCompany } from '@/lib/companies'
import { db } from '@/lib/db'
import { applications, documents, notes, tasks } from '@/lib/db/schema'
import {
  parseHttpUrl,
  readOptionalText,
  readRequiredText,
  readStage,
} from '@/lib/form-data'
import { extractSkills } from '@/lib/keywords'
import { requireUser } from '@/lib/session'

export async function createApplication(formData: FormData) {
  const user = await requireUser()
  const companyName = readRequiredText(formData, 'companyName')
  const roleTitle = readRequiredText(formData, 'roleTitle')
  const jdText = readOptionalText(formData, 'jdText')
  const companyId = await findOrCreateCompany(user.id, companyName)
  const id = randomUUID()

  await db.insert(applications).values({
    id,
    userId: user.id,
    companyId,
    roleTitle,
    location: readOptionalText(formData, 'location'),
    source: readOptionalText(formData, 'source'),
    url: parseHttpUrl(readOptionalText(formData, 'url')),
    salaryNote: readOptionalText(formData, 'salaryNote'),
    stage: readStage(formData),
    jdText,
    skills: extractSkills(jdText),
  })

  revalidatePath('/')
  redirect(`/applications/${id}`)
}

export async function updateApplication(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')
  const companyName = readRequiredText(formData, 'companyName')
  const jdText = readOptionalText(formData, 'jdText')
  const companyId = await findOrCreateCompany(user.id, companyName)

  const updated = await db
    .update(applications)
    .set({
      companyId,
      roleTitle: readRequiredText(formData, 'roleTitle'),
      location: readOptionalText(formData, 'location'),
      source: readOptionalText(formData, 'source'),
      url: parseHttpUrl(readOptionalText(formData, 'url')),
      salaryNote: readOptionalText(formData, 'salaryNote'),
      statusNote: readOptionalText(formData, 'statusNote'),
      jdText,
      skills: extractSkills(jdText),
      updatedAt: new Date(),
    })
    .where(and(eq(applications.id, id), eq(applications.userId, user.id)))
    .returning({ id: applications.id })

  if (updated.length === 0) throw new Error('Application not found')

  revalidatePath('/')
  revalidatePath(`/applications/${id}`)
}

export async function moveApplicationStage(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')
  const stage = readStage(formData)

  await db
    .update(applications)
    .set({ stage, updatedAt: new Date() })
    .where(and(eq(applications.id, id), eq(applications.userId, user.id)))

  revalidatePath('/')
  revalidatePath(`/applications/${id}`)
}

export async function deleteApplication(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')

  await db.transaction(async (tx) => {
    await tx.delete(tasks).where(and(eq(tasks.applicationId, id), eq(tasks.userId, user.id)))
    await tx.delete(notes).where(and(eq(notes.applicationId, id), eq(notes.userId, user.id)))
    await tx
      .delete(documents)
      .where(and(eq(documents.applicationId, id), eq(documents.userId, user.id)))
    await tx
      .delete(applications)
      .where(and(eq(applications.id, id), eq(applications.userId, user.id)))
  })

  revalidatePath('/')
  redirect('/')
}
