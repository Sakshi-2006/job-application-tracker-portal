'use client'

import { type ChangeEvent, useActionState, useState } from 'react'
import { importApplications } from '@/app/actions/import'
import { FormField } from '@/components/form-field'
import { SubmitButton } from '@/components/submit-button'
import { initialImportState } from '@/lib/imports'
import { inputClassName, panelClassName, textareaClassName } from '@/lib/ui'

export function CsvImportForm() {
  const [csv, setCsv] = useState('')
  const [state, formAction] = useActionState(importApplications, initialImportState)

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    if (file) setCsv(await file.text())
  }

  return (
    <form action={formAction} className={panelClassName}>
      <FormField id="csv-file" label="CSV file">
        <input
          id="csv-file"
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileChange}
          className={`${inputClassName} h-auto py-1.5 file:mr-3 file:rounded-md file:border file:border-border file:bg-secondary file:px-3 file:py-1 file:text-sm file:text-secondary-foreground`}
        />
      </FormField>

      <FormField id="csv-text" label="Or paste CSV">
        <textarea
          id="csv-text"
          name="csv"
          rows={10}
          value={csv}
          onChange={(event) => setCsv(event.target.value)}
          placeholder={'company,role,location,stage,url\nAcme,Backend Engineer,Remote,APPLIED,https://acme.example/jobs/1'}
          className={`${textareaClassName} font-mono text-xs`}
        />
      </FormField>

      <div role="status" aria-live="polite" className="text-sm">
        {state.status === 'done' && (
          <p>
            Imported {state.imported} {state.imported === 1 ? 'application' : 'applications'}. Skipped{' '}
            {state.skipped} {state.skipped === 1 ? 'row' : 'rows'} missing a company or role.
          </p>
        )}
        {state.status === 'error' && <p className="text-destructive">{state.message}</p>}
      </div>

      <div className="flex justify-end">
        <SubmitButton pendingLabel="Importing...">Import applications</SubmitButton>
      </div>
    </form>
  )
}
