'use server'

import { randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { findOrCreateCompany } from '@/lib/companies'
import { parseCsv } from '@/lib/csv'
import { db } from '@/lib/db'
import { applications, type NewApplication } from '@/lib/db/schema'
import { parseHttpUrl } from '@/lib/form-data'
import {
  firstValue,
  type ImportState,
  MAX_IMPORT_ROWS,
  normalizeHeader,
  rowToRecord,
} from '@/lib/imports'
import { parseStageName } from '@/lib/stages'
import { requireUser } from '@/lib/session'

function toOptionalUrl(value: string | null) {
  try {
    return parseHttpUrl(value)
  } catch {
    return null
  }
}

export async function importApplications(
  _previous: ImportState,
  formData: FormData,
): Promise<ImportState> {
  const user = await requireUser()
  const csv = formData.get('csv')

  if (typeof csv !== 'string' || !csv.trim()) {
    return { status: 'error', message: 'Paste CSV text or choose a file first.' }
  }

  const [header, ...dataRows] = parseCsv(csv)
  if (!header) return { status: 'error', message: 'The CSV is empty.' }

  const columns = header.map(normalizeHeader)
  if (!columns.includes('company') || !columns.includes('role')) {
    return { status: 'error', message: 'The header row needs company and role columns.' }
  }

  if (dataRows.length > MAX_IMPORT_ROWS) {
    return { status: 'error', message: `Import up to ${MAX_IMPORT_ROWS} rows at a time.` }
  }

  const companyIds = new Map<string, string>()
  const rows: NewApplication[] = []
  let skipped = 0

  for (const cells of dataRows) {
    const record = rowToRecord(columns, cells)
    const companyName = firstValue(record, 'company')
    const roleTitle = firstValue(record, 'role', 'role_title')

    if (!companyName || !roleTitle) {
      skipped += 1
      continue
    }

    const key = companyName.toLowerCase()
    let companyId = companyIds.get(key)
    if (!companyId) {
      companyId = await findOrCreateCompany(user.id, companyName)
      companyIds.set(key, companyId)
    }

    rows.push({
      id: randomUUID(),
      userId: user.id,
      companyId,
      roleTitle,
      location: firstValue(record, 'location'),
      source: firstValue(record, 'source'),
      url: toOptionalUrl(firstValue(record, 'url')),
      salaryNote: firstValue(record, 'salary', 'salary_note'),
      stage: parseStageName(firstValue(record, 'stage')),
    })
  }

  if (rows.length > 0) {
    await db.insert(applications).values(rows)
  }

  revalidatePath('/')
  return { status: 'done', imported: rows.length, skipped }
}
