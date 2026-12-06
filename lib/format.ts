const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'UTC',
})

export const formatDate = (date: Date) => dateFormatter.format(date)

export const formatDateTime = (date: Date) => `${dateTimeFormatter.format(date)} UTC`

export const isPastDue = (date: Date, now: Date = new Date()) => date.getTime() < now.getTime()
