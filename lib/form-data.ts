import { isStage, type Stage } from '@/lib/stages'

export function readText(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export function readRequiredText(formData: FormData, key: string): string {
  const value = readText(formData, key)
  if (!value) throw new Error(`Missing required field: ${key}`)
  return value
}

export function readOptionalText(formData: FormData, key: string): string | null {
  return readText(formData, key) || null
}

export function parseHttpUrl(value: string | null): string | null {
  if (!value) return null
  const url = new URL(value)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('Links must start with http:// or https://')
  }
  return url.toString()
}

export function readStage(formData: FormData): Stage {
  const value = readRequiredText(formData, 'stage')
  if (!isStage(value)) throw new Error('Invalid stage')
  return value
}
