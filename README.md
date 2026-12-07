# Job Application Tracker Portal

A full-stack job search workspace for organizing applications, tracking pipeline stages, recording follow-up tasks, and reviewing search analytics.

## Live application

[Open the live app](https://job-application-tracker-portal-omega.vercel.app)

## Features

- Email and password authentication
- Application pipeline with Saved, Applied, Interview, Offer, and Rejected stages
- Application details, company contacts, notes, documents, and tasks
- CSV import for bulk application entry
- Search reports with stage counts, response rate, weekly activity, and top skills
- Per-user PostgreSQL data isolation

## Technology stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui and Radix UI primitives
- Better Auth
- Drizzle ORM
- PostgreSQL
- Vercel Analytics

## Project structure

```text
app/
  (app)/          Authenticated pages for the board, application details, reports, and CSV import
  actions/        Server actions for applications, activity, and imports
  api/            Better Auth and task API routes
  sign-in/        Sign-in page
  sign-up/        Sign-up page
components/
  ui/             Reusable shadcn/ui primitives
  add-application-form.tsx
  application-editor.tsx
  application-card.tsx
  stage-board.tsx
  reports-view.tsx
lib/
  db/             PostgreSQL connection and Drizzle schema
  auth.ts         Better Auth server configuration
  auth-client.ts  Better Auth client
  queries.ts      Board and report queries
  csv.ts          CSV parsing and validation helpers
public/           Icons and static assets
```

## Local development

### Prerequisites

- Node.js
- pnpm
- A PostgreSQL database

### Setup

1. Clone the repository:

```bash
git clone https://github.com/Sakshi-2006/job-application-tracker-portal.git
cd job-application-tracker-portal
```

2. Install dependencies:

```bash
pnpm install
```

3. Create a `.env.local` file with the required database and authentication values:

```env
DATABASE_URL=postgresql://username:password@host:5432/database
BETTER_AUTH_URL=http://localhost:3000
```

4. Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
pnpm dev     # Start the development server
pnpm build   # Create a production build
pnpm start   # Run the production server
```

## Database

The Drizzle schema in `lib/db/schema.ts` defines users, sessions, accounts, verification records, companies, applications, contacts, tasks, notes, and documents. The application uses `DATABASE_URL` to connect through a PostgreSQL pool in `lib/db/index.ts`.

## Authentication

Better Auth provides email/password sign-in and sign-up through `lib/auth.ts`. Authentication endpoints are handled by `app/api/auth/[...all]/route.ts`, and all application pages require an authenticated user.
