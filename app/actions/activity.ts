'use server'

import { randomUUID } from 'node:crypto'
import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'
import { applications, contacts, documents, notes, tasks } from '@/lib/db/schema'
import { isDocumentKind } from '@/lib/documents'
import {
  parseHttpUrl,
  readOptionalText,
  readRequiredText,
} from '@/lib/form-data'
import { requireUser } from '@/lib/session'

async function requireOwnedApplication(userId: string, applicationId: string) {
  const [application] = await db
    .select({ id: applications.id, companyId: applications.companyId })
    .from(applications)
    .where(and(eq(applications.id, applicationId), eq(applications.userId, userId)))
    .limit(1)

  if (!application) throw new Error('Application not found')
  return application
}

function revalidateApplication(applicationId: string) {
  revalidatePath(`/applications/${applicationId}`)
  revalidatePath('/')
}

export async function addTask(formData: FormData) {
  const user = await requireUser()
  const applicationId = readRequiredText(formData, 'applicationId')
  await requireOwnedApplication(user.id, applicationId)

  const dueAt = new Date(readRequiredText(formData, 'dueAt'))
  if (Number.isNaN(dueAt.getTime())) throw new Error('Invalid due date')

  await db.insert(tasks).values({
    id: randomUUID(),
    userId: user.id,
    applicationId,
    title: readRequiredText(formData, 'title'),
    dueAt,
  })

  revalidateApplication(applicationId)
}

export async function toggleTask(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')
  const applicationId = readRequiredText(formData, 'applicationId')
  const done = readRequiredText(formData, 'done') === 'true'

  await db
    .update(tasks)
    .set({ done })
    .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)))

  revalidateApplication(applicationId)
}

export async function deleteTask(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')
  const applicationId = readRequiredText(formData, 'applicationId')

  await db.delete(tasks).where(and(eq(tasks.id, id), eq(tasks.userId, user.id)))

  revalidateApplication(applicationId)
}

export async function addNote(formData: FormData) {
  const user = await requireUser()
  const applicationId = readRequiredText(formData, 'applicationId')
  await requireOwnedApplication(user.id, applicationId)

  await db.insert(notes).values({
    id: randomUUID(),
    userId: user.id,
    applicationId,
    content: readRequiredText(formData, 'content'),
  })

  revalidateApplication(applicationId)
}

export async function deleteNote(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')
  const applicationId = readRequiredText(formData, 'applicationId')

  await db.delete(notes).where(and(eq(notes.id, id), eq(notes.userId, user.id)))

  revalidateApplication(applicationId)
}

export async function addContact(formData: FormData) {
  const user = await requireUser()
  const applicationId = readRequiredText(formData, 'applicationId')
  const application = await requireOwnedApplication(user.id, applicationId)
  if (!application.companyId) throw new Error('Add a company before adding contacts')

  await db.insert(contacts).values({
    id: randomUUID(),
    userId: user.id,
    companyId: application.companyId,
    name: readRequiredText(formData, 'name'),
    title: readOptionalText(formData, 'title'),
    email: readOptionalText(formData, 'email'),
    phone: readOptionalText(formData, 'phone'),
  })

  revalidateApplication(applicationId)
}

export async function deleteContact(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')
  const applicationId = readRequiredText(formData, 'applicationId')

  await db.delete(contacts).where(and(eq(contacts.id, id), eq(contacts.userId, user.id)))

  revalidateApplication(applicationId)
}

export async function addDocument(formData: FormData) {
  const user = await requireUser()
  const applicationId = readRequiredText(formData, 'applicationId')
  await requireOwnedApplication(user.id, applicationId)

  const kind = readRequiredText(formData, 'kind')
  if (!isDocumentKind(kind)) throw new Error('Invalid document kind')

  const url = parseHttpUrl(readRequiredText(formData, 'url'))
  if (!url) throw new Error('A document link is required')

  await db.insert(documents).values({
    id: randomUUID(),
    userId: user.id,
    applicationId,
    kind,
    filename: readRequiredText(formData, 'filename'),
    url,
  })

  revalidateApplication(applicationId)
}

export async function deleteDocument(formData: FormData) {
  const user = await requireUser()
  const id = readRequiredText(formData, 'id')
  const applicationId = readRequiredText(formData, 'applicationId')

  await db
    .delete(documents)
    .where(and(eq(documents.id, id), eq(documents.userId, user.id)))

  revalidateApplication(applicationId)
}
