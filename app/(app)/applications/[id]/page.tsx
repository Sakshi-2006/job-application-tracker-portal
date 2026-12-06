import Link from 'next/link'
import { notFound } from 'next/navigation'
import { deleteApplication } from '@/app/actions/applications'
import { ApplicationEditor } from '@/components/application-editor'
import { ConfirmSubmitButton } from '@/components/confirm-submit-button'
import { ContactsPanel } from '@/components/contacts-panel'
import { DocumentsPanel } from '@/components/documents-panel'
import { NotesPanel } from '@/components/notes-panel'
import { StageSelect } from '@/components/stage-select'
import { TaskPanel } from '@/components/task-panel'
import { getApplicationDetail } from '@/lib/queries'
import { requireUser } from '@/lib/session'

export default async function ApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser()
  const { id } = await params
  const detail = await getApplicationDetail(user.id, id)

  if (!detail) notFound()

  const { application, company, tasks, notes, documents, contacts } = detail
  const companyName = company?.name ?? ''

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Link
            href="/"
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to board
          </Link>
          <h1 className="text-2xl font-semibold text-balance">{application.roleTitle}</h1>
          <p className="text-sm text-muted-foreground">
            {companyName || 'No company'}
            {application.location ? ` · ${application.location}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <StageSelect applicationId={application.id} stage={application.stage} />
          <form action={deleteApplication}>
            <input type="hidden" name="id" value={application.id} />
            <ConfirmSubmitButton
              variant="destructive"
              size="sm"
              pendingLabel="Deleting..."
              message="Delete this application along with its follow-ups, notes, and documents?"
            >
              Delete
            </ConfirmSubmitButton>
          </form>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <ApplicationEditor application={application} companyName={companyName} />

        <div className="flex flex-col gap-6">
          <TaskPanel applicationId={application.id} tasks={tasks} />
          <NotesPanel applicationId={application.id} notes={notes} />
          <ContactsPanel applicationId={application.id} hasCompany={Boolean(company)} contacts={contacts} />
          <DocumentsPanel applicationId={application.id} documents={documents} />
        </div>
      </div>
    </main>
  )
}
