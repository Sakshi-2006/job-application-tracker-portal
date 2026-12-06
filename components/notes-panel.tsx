import { addNote, deleteNote } from '@/app/actions/activity'
import { FormField } from '@/components/form-field'
import { SubmitButton } from '@/components/submit-button'
import { formatDate } from '@/lib/format'
import { eyebrowClassName, panelClassName, textareaClassName } from '@/lib/ui'

type NoteItem = { id: string; content: string; createdAt: Date }

export function NotesPanel({ applicationId, notes }: { applicationId: string; notes: NoteItem[] }) {
  return (
    <section aria-labelledby="notes-title" className={panelClassName}>
      <h2 id="notes-title" className={eyebrowClassName}>
        Notes
      </h2>

      {notes.length === 0 ? (
        <p className="text-sm text-muted-foreground">No notes yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {notes.map((note) => (
            <li key={note.id} className="flex flex-col gap-2 border-b border-border pb-3 last:border-b-0 last:pb-0">
              <p className="whitespace-pre-wrap text-sm">{note.content}</p>
              <div className="flex items-center justify-between gap-2">
                <time dateTime={note.createdAt.toISOString()} className="font-mono text-xs text-muted-foreground">
                  {formatDate(note.createdAt)}
                </time>
                <form action={deleteNote}>
                  <input type="hidden" name="id" value={note.id} />
                  <input type="hidden" name="applicationId" value={applicationId} />
                  <SubmitButton variant="ghost" size="sm" pendingLabel="Removing...">
                    Remove
                  </SubmitButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form action={addNote} className="flex flex-col gap-3 border-t border-border pt-4">
        <input type="hidden" name="applicationId" value={applicationId} />
        <FormField id="note-content" label="Add a note">
          <textarea
            id="note-content"
            name="content"
            required
            rows={3}
            placeholder="Interview prep, recruiter call summary, what they asked"
            className={textareaClassName}
          />
        </FormField>
        <div className="flex justify-end">
          <SubmitButton pendingLabel="Adding...">Add note</SubmitButton>
        </div>
      </form>
    </section>
  )
}
