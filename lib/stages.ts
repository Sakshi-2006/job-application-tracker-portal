export const STAGES = ['SAVED', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED'] as const

export type Stage = (typeof STAGES)[number]

export const STAGE_LABELS: Record<Stage, string> = {
  SAVED: 'Saved',
  APPLIED: 'Applied',
  INTERVIEW: 'Interview',
  OFFER: 'Offer',
  REJECTED: 'Rejected',
}

const STAGE_ALIASES: Record<string, Stage> = {
  SAVE: 'SAVED',
  INTERVIEWING: 'INTERVIEW',
  SCREENING: 'APPLIED',
  WON: 'OFFER',
  DECLINED: 'REJECTED',
}

export function isStage(value: string): value is Stage {
  return (STAGES as readonly string[]).includes(value)
}

export function parseStageName(value: string | null | undefined): Stage {
  const key = (value ?? '').trim().toUpperCase().replace(/[\s-]+/g, '_')
  if (isStage(key)) return key
  return STAGE_ALIASES[key] ?? 'SAVED'
}
