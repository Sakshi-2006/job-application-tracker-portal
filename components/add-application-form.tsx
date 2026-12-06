import { createApplication } from '@/app/actions/applications'
import { FormField } from '@/components/form-field'
import { SubmitButton } from '@/components/submit-button'
import { STAGES, STAGE_LABELS } from '@/lib/stages'
import { inputClassName, textareaClassName } from '@/lib/ui'

export function AddApplicationForm() {
  return (
    <details className="group rounded-xl border border-border bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        Add an application
        <span aria-hidden="true" className="font-mono text-lg text-muted-foreground transition-transform group-open:rotate-45">
          +
        </span>
      </summary>

      <form action={createApplication} className="grid gap-4 border-t border-border p-5 md:grid-cols-2">
        <FormField id="new-companyName" label="Company">
          <input id="new-companyName" name="companyName" required className={inputClassName} />
        </FormField>
        <FormField id="new-roleTitle" label="Role">
          <input id="new-roleTitle" name="roleTitle" required className={inputClassName} />
        </FormField>
        <FormField id="new-location" label="Location">
          <input id="new-location" name="location" className={inputClassName} />
        </FormField>
        <FormField id="new-stage" label="Stage">
          <select id="new-stage" name="stage" defaultValue="SAVED" className={inputClassName}>
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {STAGE_LABELS[stage]}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="new-url" label="Posting link">
          <input id="new-url" name="url" type="url" placeholder="https://" className={inputClassName} />
        </FormField>
        <FormField id="new-source" label="Found on">
          <input id="new-source" name="source" placeholder="LinkedIn, referral, careers page" className={inputClassName} />
        </FormField>
        <FormField id="new-salaryNote" label="Salary note">
          <input id="new-salaryNote" name="salaryNote" className={inputClassName} />
        </FormField>
        <FormField id="new-jdText" label="Job description" className="md:col-span-2">
          <textarea
            id="new-jdText"
            name="jdText"
            rows={5}
            placeholder="Paste the posting. Skills such as TypeScript or Postgres are detected automatically."
            className={textareaClassName}
          />
        </FormField>
        <div className="md:col-span-2 md:justify-self-end">
          <SubmitButton pendingLabel="Saving...">Save application</SubmitButton>
        </div>
      </form>
    </details>
  )
}
