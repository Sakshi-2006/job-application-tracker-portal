import { ApplicationCard } from '@/components/application-card'
import type { BoardApplication } from '@/lib/queries'
import { STAGES, STAGE_LABELS } from '@/lib/stages'

export function StageBoard({ applications }: { applications: BoardApplication[] }) {
  return (
    <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
      {STAGES.map((stage) => {
        const stageApplications = applications.filter((application) => application.stage === stage)

        return (
          <section
            key={stage}
            aria-labelledby={`stage-${stage}`}
            className="flex w-72 shrink-0 snap-start flex-col gap-3 md:w-auto"
          >
            <header className="flex items-center justify-between border-b border-border pb-2">
              <h2 id={`stage-${stage}`} className="text-sm font-medium">
                {STAGE_LABELS[stage]}
              </h2>
              <span className="font-mono text-xs text-muted-foreground">{stageApplications.length}</span>
            </header>

            {stageApplications.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nothing here yet.</p>
            ) : (
              <ol className="flex flex-col gap-3">
                {stageApplications.map((application) => (
                  <li key={application.id}>
                    <ApplicationCard application={application} />
                  </li>
                ))}
              </ol>
            )}
          </section>
        )
      })}
    </div>
  )
}
