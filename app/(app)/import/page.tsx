import { CsvImportForm } from '@/components/csv-import-form'
import { eyebrowClassName } from '@/lib/ui'

export default function ImportPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8">
      <header className="flex flex-col gap-2">
        <p className={eyebrowClassName}>Bulk entry</p>
        <h1 className="text-2xl font-semibold text-balance">Import applications from CSV</h1>
        <p className="text-sm text-muted-foreground">
          The first row must be a header. Only <code className="font-mono text-xs">company</code> and{' '}
          <code className="font-mono text-xs">role</code> are required. Optional columns are{' '}
          <code className="font-mono text-xs">location</code>, <code className="font-mono text-xs">url</code>,{' '}
          <code className="font-mono text-xs">stage</code> (Saved, Applied, Interview, Offer, Rejected),{' '}
          <code className="font-mono text-xs">source</code>, and <code className="font-mono text-xs">salary</code>.
          Up to 500 rows per import.
        </p>
      </header>
      <CsvImportForm />
    </main>
  )
}
