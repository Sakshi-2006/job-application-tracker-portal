export type ImportState =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'done'; imported: number; skipped: number }

export const initialImportState: ImportState = { status: 'idle' }

export const MAX_IMPORT_ROWS = 500

export function normalizeHeader(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, '_')
}

export function rowToRecord(columns: string[], row: string[]): Record<string, string> {
  return Object.fromEntries(columns.map((column, index) => [column, (row[index] ?? '').trim()]))
}

export function firstValue(record: Record<string, string>, ...keys: string[]): string | null {
  for (const key of keys) {
    const value = record[key]
    if (value) return value
  }
  return null
}
