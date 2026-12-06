import Link from 'next/link'
import { StageSelect } from '@/components/stage-select'
import { formatDate, isPastDue } from '@/lib/format'
import type { BoardApplication } from '@/lib/queries'

export function ApplicationCard({ application }: { application: BoardApplication }) {
  const { nextTask } = application
  const nextTaskIsOverdue = nextTask ? isPastDue(nextTask.dueAt) : false

  return (
    <article className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-col gap-1">
        <p className="text-xs text-muted-foreground">{application.companyName}</p>
        <h3 className="text-sm font-medium text-balance">
          <Link
            href={`/applications/${application.id}`}
            className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {application.roleTitle}
          </Link>
        </h3>
        {application.location && <p className="text-xs text-muted-foreground">{application.location}</p>}
      </div>

      {nextTask && (
        <p className="flex flex-wrap items-baseline gap-x-2 text-xs">
          <span className="text-muted-foreground">Next:</span>
          <span className="min-w-0 truncate">{nextTask.title}</span>
          <time
            dateTime={nextTask.dueAt.toISOString()}
            className={`font-mono ${nextTaskIsOverdue ? 'text-destructive' : 'text-muted-foreground'}`}
          >
            {formatDate(nextTask.dueAt)}
          </time>
        </p>
      )}

      <p className="font-mono text-xs text-muted-foreground">Updated {formatDate(application.updatedAt)}</p>

      <StageSelect applicationId={application.id} stage={application.stage} />
    </article>
  )
}
