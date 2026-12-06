import { AddApplicationForm } from '@/components/add-application-form'
import { StageBoard } from '@/components/stage-board'
import { getBoardData } from '@/lib/queries'
import { requireUser } from '@/lib/session'

export default async function BoardPage() {
  const user = await requireUser()
  const applications = await getBoardData(user.id)

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Pipeline</p>
          <h1 className="text-2xl font-semibold text-balance">Your applications</h1>
        </div>
        <p className="font-mono text-sm text-muted-foreground">{applications.length} tracked</p>
      </header>
      <AddApplicationForm />
      <StageBoard applications={applications} />
    </main>
  )
}
