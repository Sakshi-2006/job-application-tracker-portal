const REMINDER_LEAD_MINUTES = 30
const EVENT_LENGTH_MINUTES = 30

const formatUtc = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')

const escapeIcsText = (value: string) =>
  value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')

export function buildTaskIcs(task: { id: string; title: string; dueAt: Date; description: string }) {
  const dueAtEnd = new Date(task.dueAt.getTime() + EVENT_LENGTH_MINUTES * 60_000)

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ledger//Job Search Tracker//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${task.id}@ledger`,
    `DTSTAMP:${formatUtc(new Date())}`,
    `DTSTART:${formatUtc(task.dueAt)}`,
    `DTEND:${formatUtc(dueAtEnd)}`,
    `SUMMARY:${escapeIcsText(task.title)}`,
    `DESCRIPTION:${escapeIcsText(task.description)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(task.title)}`,
    `TRIGGER:-PT${REMINDER_LEAD_MINUTES}M`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}
