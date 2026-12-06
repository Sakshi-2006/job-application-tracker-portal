import { addTask, deleteTask, toggleTask } from '@/app/actions/activity'
import { FormField } from '@/components/form-field'
import { SubmitButton } from '@/components/submit-button'
import { formatDateTime, isPastDue } from '@/lib/format'
import { eyebrowClassName, inputClassName, panelClassName } from '@/lib/ui'

type TaskItem = { id: string; title: string; dueAt: Date; done: boolean }

export function TaskPanel({ applicationId, tasks }: { applicationId: string; tasks: TaskItem[] }) {
  return (
    <section aria-labelledby="tasks-title" className={panelClassName}>
      <h2 id="tasks-title" className={eyebrowClassName}>
        Follow-ups
      </h2>

      {tasks.length === 0 ? (
        <p className="text-sm text-muted-foreground">No follow-ups yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {tasks.map((task) => {
            const overdue = !task.done && isPastDue(task.dueAt)

            return (
              <li key={task.id} className="flex flex-col gap-2 border-b border-border pb-3 last:border-b-0 last:pb-0">
                <div className="flex flex-col gap-0.5">
                  <p className={`text-sm ${task.done ? 'text-muted-foreground line-through' : ''}`}>{task.title}</p>
                  <time
                    dateTime={task.dueAt.toISOString()}
                    className={`font-mono text-xs ${overdue ? 'text-destructive' : 'text-muted-foreground'}`}
                  >
                    {overdue ? 'Overdue · ' : ''}
                    {formatDateTime(task.dueAt)}
                  </time>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <form action={toggleTask}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="applicationId" value={applicationId} />
                    <input type="hidden" name="done" value={String(!task.done)} />
                    <SubmitButton variant="outline" size="sm" pendingLabel="Saving...">
                      {task.done ? 'Reopen' : 'Mark done'}
                    </SubmitButton>
                  </form>
                  {!task.done && (
                    <a
                      href={`/api/tasks/${task.id}/ics`}
                      className="rounded-sm text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      Add reminder to calendar
                    </a>
                  )}
                  <form action={deleteTask}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="applicationId" value={applicationId} />
                    <SubmitButton variant="ghost" size="sm" pendingLabel="Removing...">
                      Remove
                    </SubmitButton>
                  </form>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <form action={addTask} className="grid gap-3 border-t border-border pt-4">
        <input type="hidden" name="applicationId" value={applicationId} />
        <FormField id="task-title" label="Follow-up">
          <input
            id="task-title"
            name="title"
            required
            placeholder="Email recruiter about timeline"
            className={inputClassName}
          />
        </FormField>
        <FormField id="task-due" label="Due">
          <input id="task-due" name="dueAt" type="datetime-local" required className={inputClassName} />
        </FormField>
        <div className="flex justify-end">
          <SubmitButton pendingLabel="Adding...">Add follow-up</SubmitButton>
        </div>
      </form>
    </section>
  )
}
