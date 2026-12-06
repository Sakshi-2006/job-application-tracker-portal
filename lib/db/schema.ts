import { sql } from 'drizzle-orm'
import { boolean, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

const timestampColumn = (name: string) => timestamp(name, { withTimezone: true, mode: 'date' })

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
  updatedAt: timestampColumn('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  token: text('token').notNull().unique(),
  expiresAt: timestampColumn('expiresAt').notNull(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
  updatedAt: timestampColumn('updatedAt').notNull().defaultNow(),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestampColumn('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestampColumn('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
  updatedAt: timestampColumn('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestampColumn('expiresAt').notNull(),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
  updatedAt: timestampColumn('updatedAt').notNull().defaultNow(),
})

export const companies = pgTable('companies', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  name: text('name').notNull(),
  website: text('website'),
  location: text('location'),
  notes: text('notes'),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
})

export const applications = pgTable('applications', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  companyId: text('companyId'),
  roleTitle: text('roleTitle').notNull(),
  location: text('location'),
  source: text('source'),
  url: text('url'),
  salaryNote: text('salaryNote'),
  stage: text('stage').notNull().default('SAVED'),
  statusNote: text('statusNote'),
  jdText: text('jdText'),
  skills: text('skills')
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
  updatedAt: timestampColumn('updatedAt').notNull().defaultNow(),
})

export const contacts = pgTable('contacts', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  companyId: text('companyId'),
  name: text('name').notNull(),
  email: text('email'),
  phone: text('phone'),
  title: text('title'),
  notes: text('notes'),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
})

export const tasks = pgTable('tasks', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  applicationId: text('applicationId').notNull(),
  title: text('title').notNull(),
  dueAt: timestampColumn('dueAt').notNull(),
  done: boolean('done').notNull().default(false),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
})

export const notes = pgTable('notes', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  applicationId: text('applicationId').notNull(),
  content: text('content').notNull(),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
})

export const documents = pgTable('documents', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  applicationId: text('applicationId').notNull(),
  kind: text('kind').notNull(),
  filename: text('filename').notNull(),
  url: text('url').notNull(),
  createdAt: timestampColumn('createdAt').notNull().defaultNow(),
})

export type Application = typeof applications.$inferSelect
export type NewApplication = typeof applications.$inferInsert
export type Task = typeof tasks.$inferSelect
