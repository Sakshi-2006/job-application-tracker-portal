import { updateApplication } from '@/app/actions/applications'
import { FormField } from '@/components/form-field'
import { SubmitButton } from '@/components/submit-button'
import type { Application } from '@/lib/db/schema'
import { eyebrowClassName, inputClassName, panelClassName, textareaClassName } from '@/lib/ui'

export function ApplicationEditor({
  application,
  companyName,
}: {
  application: Application
  companyName: string
}) {
  return (
    <div className="flex flex-col gap-4">
      <section aria-labelledby="skills-title" className={panelClassName}>
        <h2 id="skills-title" className={eyebrowClassName}>
          Skills detected
        </h2>
        {application.skills.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Add the job description below to detect skills automatically.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {application.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        )}
      </section>

      <form action={updateApplication} className={panelClassName}>
        <h2 className={eyebrowClassName}>Details</h2>
        <input type="hidden" name="id" value={application.id} />

        <div className="grid gap-4 md:grid-cols-2">
          <FormField id="edit-companyName" label="Company">
            <input
              id="edit-companyName"
              name="companyName"
              required
              defaultValue={companyName}
              className={inputClassName}
            />
          </FormField>
          <FormField id="edit-roleTitle" label="Role">
            <input
              id="edit-roleTitle"
              name="roleTitle"
              required
              defaultValue={application.roleTitle}
              className={inputClassName}
            />
          </FormField>
          <FormField id="edit-location" label="Location">
            <input
              id="edit-location"
              name="location"
              defaultValue={application.location ?? ''}
              className={inputClassName}
            />
          </FormField>
          <FormField id="edit-source" label="Found on">
            <input
              id="edit-source"
              name="source"
              defaultValue={application.source ?? ''}
              className={inputClassName}
            />
          </FormField>
          <FormField id="edit-url" label="Posting link">
            <input
              id="edit-url"
              name="url"
              type="url"
              placeholder="https://"
              defaultValue={application.url ?? ''}
              className={inputClassName}
            />
          </FormField>
          <FormField id="edit-salaryNote" label="Salary note">
            <input
              id="edit-salaryNote"
              name="salaryNote"
              defaultValue={application.salaryNote ?? ''}
              className={inputClassName}
            />
          </FormField>
          <FormField id="edit-statusNote" label="Status note" className="md:col-span-2">
            <textarea
              id="edit-statusNote"
              name="statusNote"
              rows={2}
              defaultValue={application.statusNote ?? ''}
              className={textareaClassName}
            />
          </FormField>
          <FormField id="edit-jdText" label="Job description" className="md:col-span-2">
            <textarea
              id="edit-jdText"
              name="jdText"
              rows={8}
              defaultValue={application.jdText ?? ''}
              className={`${textareaClassName} text-sm`}
            />
          </FormField>
        </div>

        <div className="flex justify-end">
          <SubmitButton pendingLabel="Saving...">Save details</SubmitButton>
        </div>
      </form>
    </div>
  )
}
