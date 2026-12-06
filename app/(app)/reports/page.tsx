import { ReportsView } from '@/components/reports-view'
import { getReportData } from '@/lib/queries'
import { requireUser } from '@/lib/session'
import { eyebrowClassName } from '@/lib/ui'

export default async function ReportsPage() {
  const user = await requireUser()
  const report = await getReportData(user.id)

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
      <header className="flex flex-col gap-1">
        <p className={eyebrowClassName}>Analytics</p>
        <h1 className="text-2xl font-semibold text-balance">Search reports</h1>
      </header>
      <ReportsView report={report} />
    </main>
  )
}
