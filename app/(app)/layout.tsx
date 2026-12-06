import { AppHeader } from '@/components/app-header'
import { requireUser } from '@/lib/session'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser()

  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader email={user.email} />
      {children}
    </div>
  )
}
