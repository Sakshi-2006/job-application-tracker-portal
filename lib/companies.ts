import { randomUUID } from 'node:crypto'
import { and, eq, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { companies } from '@/lib/db/schema'

export async function findOrCreateCompany(userId: string, name: string): Promise<string> {
  const [existing] = await db
    .select({ id: companies.id })
    .from(companies)
    .where(and(eq(companies.userId, userId), sql`lower(${companies.name}) = lower(${name})`))
    .limit(1)

  if (existing) return existing.id

  const id = randomUUID()
  await db.insert(companies).values({ id, userId, name })
  return id
}
