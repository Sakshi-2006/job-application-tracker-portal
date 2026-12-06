import { addDocument, deleteDocument } from '@/app/actions/activity'
import { FormField } from '@/components/form-field'
import { SubmitButton } from '@/components/submit-button'
import { DOCUMENT_KIND_LABELS, DOCUMENT_KINDS, type DocumentKind, isDocumentKind } from '@/lib/documents'
import { eyebrowClassName, inputClassName, panelClassName } from '@/lib/ui'

type DocumentItem = { id: string; kind: string; filename: string; url: string }

export function DocumentsPanel({
  applicationId,
  documents,
}: {
  applicationId: string
  documents: DocumentItem[]
}) {
  return (
    <section aria-labelledby="documents-title" className={panelClassName}>
      <h2 id="documents-title" className={eyebrowClassName}>
        Documents
      </h2>

      {documents.length === 0 ? (
        <p className="text-sm text-muted-foreground">No documents linked yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {documents.map((document) => (
            <li key={document.id} className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-b-0 last:pb-0">
              <div className="flex min-w-0 flex-col gap-0.5">
                <a
                  href={document.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-sm underline-offset-4 hover:underline"
                >
                  {document.filename}
                </a>
                <span className="font-mono text-xs text-muted-foreground">
                  {isDocumentKind(document.kind) ? DOCUMENT_KIND_LABELS[document.kind] : document.kind}
                </span>
              </div>
              <form action={deleteDocument}>
                <input type="hidden" name="id" value={document.id} />
                <input type="hidden" name="applicationId" value={applicationId} />
                <SubmitButton variant="ghost" size="sm" pendingLabel="Removing...">
                  Remove
                </SubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}

      <form action={addDocument} className="grid gap-3 border-t border-border pt-4 md:grid-cols-2">
        <input type="hidden" name="applicationId" value={applicationId} />
        <FormField id="doc-kind" label="Type">
          <select id="doc-kind" name="kind" defaultValue={'resume' satisfies DocumentKind} className={inputClassName}>
            {DOCUMENT_KINDS.map((kind) => (
              <option key={kind} value={kind}>
                {DOCUMENT_KIND_LABELS[kind]}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="doc-filename" label="Name">
          <input id="doc-filename" name="filename" required placeholder="Resume v3 (Backend)" className={inputClassName} />
        </FormField>
        <FormField id="doc-url" label="Link" className="md:col-span-2">
          <input id="doc-url" name="url" type="url" required placeholder="https://" className={inputClassName} />
        </FormField>
        <div className="flex justify-end md:col-span-2">
          <SubmitButton pendingLabel="Adding...">Link document</SubmitButton>
        </div>
      </form>
    </section>
  )
}
