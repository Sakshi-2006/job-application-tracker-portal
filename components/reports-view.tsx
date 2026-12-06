import type { ReportData } from '@/lib/queries'
import { STAGES, STAGE_LABELS } from '@/lib/stages'
import { eyebrowClassName, panelClassName } from '@/lib/ui'

export function ReportsView({ report }: { report: ReportData }) {
  const stats = [
    { label: 'Tracked', value: String(report.total) },
    { label: 'Applied or later', value: String(report.appliedCount) },
    { label: 'Response rate', value: `${report.responseRate}%` },
    { label: 'Overdue follow-ups', value: String(report.overdueCount) },
  ]
  const maxWeeklyCount = Math.max(1, ...report.weeks.map((week) => week.count))

  return (
    <div className="flex flex-col gap-8">
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`${panelClassName} gap-1`}>
            <dt className="text-xs text-muted-foreground">{stat.label}</dt>
            <dd className="font-mono text-2xl font-semibold">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="pipeline-title" className={panelClassName}>
          <h2 id="pipeline-title" className={eyebrowClassName}>
            Pipeline
          </h2>
          <ul className="flex flex-col gap-3">
            {STAGES.map((stage) => {
              const count = report.stageCounts[stage]
              const share = report.total === 0 ? 0 : Math.round((count / report.total) * 100)

              return (
                <li key={stage} className="grid grid-cols-[6rem_1fr_2.5rem] items-center gap-3 text-sm">
                  <span className="text-muted-foreground">{STAGE_LABELS[stage]}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-primary" style={{ width: `${share}%` }} />
                  </span>
                  <span className="text-right font-mono">{count}</span>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="skills-report-title" className={panelClassName}>
          <h2 id="skills-report-title" className={eyebrowClassName}>
            Most requested skills
          </h2>
          {report.topSkills.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Skills appear here once job descriptions are saved with applications.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {report.topSkills.map((item) => (
                <li key={item.skill} className="flex items-center justify-between gap-3 text-sm">
                  <span>{item.skill}</span>
                  <span className="font-mono text-xs text-muted-foreground">{item.count}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section aria-labelledby="weekly-title" className={panelClassName}>
        <h2 id="weekly-title" className={eyebrowClassName}>
          Applications added, last 8 weeks
        </h2>
        <ol className="grid h-44 grid-cols-8 items-end gap-2">
          {report.weeks.map((week) => {
            const height = Math.round((week.count / maxWeeklyCount) * 100)

            return (
              <li key={week.label} className="flex h-full flex-col justify-end gap-2">
                <span className="text-center font-mono text-xs text-muted-foreground">{week.count}</span>
                <span
                  aria-hidden="true"
                  className="block w-full rounded-t-sm bg-primary/80"
                  style={{ height: `${Math.max(height, week.count > 0 ? 4 : 0)}%` }}
                />
                <span className="text-center font-mono text-[10px] text-muted-foreground">{week.label}</span>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
