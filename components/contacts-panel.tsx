import { addContact, deleteContact } from '@/app/actions/activity'
import { FormField } from '@/components/form-field'
import { SubmitButton } from '@/components/submit-button'
import { eyebrowClassName, inputClassName, panelClassName } from '@/lib/ui'

type ContactItem = {
  id: string
  name: string
  title: string | null
  email: string | null
  phone: string | null
}

export function ContactsPanel({
  applicationId,
  hasCompany,
  contacts,
}: {
  applicationId: string
  hasCompany: boolean
  contacts: ContactItem[]
}) {
  return (
    <section aria-labelledby="contacts-title" className={panelClassName}>
      <h2 id="contacts-title" className={eyebrowClassName}>
        Contacts
      </h2>

      {contacts.length === 0 ? (
        <p className="text-sm text-muted-foreground">No contacts at this company yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {contacts.map((contact) => (
            <li key={contact.id} className="flex items-start justify-between gap-3 border-b border-border pb-3 last:border-b-0 last:pb-0">
              <div className="flex min-w-0 flex-col gap-0.5 text-sm">
                <p className="font-medium">{contact.name}</p>
                {contact.title && <p className="text-xs text-muted-foreground">{contact.title}</p>}
                {contact.email && (
                  <a href={`mailto:${contact.email}`} className="truncate text-xs underline-offset-4 hover:underline">
                    {contact.email}
                  </a>
                )}
                {contact.phone && <p className="font-mono text-xs text-muted-foreground">{contact.phone}</p>}
              </div>
              <form action={deleteContact}>
                <input type="hidden" name="id" value={contact.id} />
                <input type="hidden" name="applicationId" value={applicationId} />
                <SubmitButton variant="ghost" size="sm" pendingLabel="Removing...">
                  Remove
                </SubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}

      {hasCompany ? (
        <form action={addContact} className="grid gap-3 border-t border-border pt-4 md:grid-cols-2">
          <input type="hidden" name="applicationId" value={applicationId} />
          <FormField id="contact-name" label="Name" className="md:col-span-2">
            <input id="contact-name" name="name" required className={inputClassName} />
          </FormField>
          <FormField id="contact-title" label="Title">
            <input id="contact-title" name="title" className={inputClassName} />
          </FormField>
          <FormField id="contact-email" label="Email">
            <input id="contact-email" name="email" type="email" className={inputClassName} />
          </FormField>
          <FormField id="contact-phone" label="Phone">
            <input id="contact-phone" name="phone" type="tel" className={inputClassName} />
          </FormField>
          <div className="flex items-end justify-end md:col-span-2">
            <SubmitButton pendingLabel="Adding...">Add contact</SubmitButton>
          </div>
        </form>
      ) : (
        <p className="border-t border-border pt-4 text-sm text-muted-foreground">
          Add a company to this application before saving contacts.
        </p>
      )}
    </section>
  )
}
