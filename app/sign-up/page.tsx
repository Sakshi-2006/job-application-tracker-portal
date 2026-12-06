import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth-form'
import { getCurrentUser } from '@/lib/session'

export default async function SignUpPage() {
  if (await getCurrentUser()) redirect('/')

  return (
    <main className="grid min-h-dvh place-items-center px-4 py-12">
      <AuthForm mode="sign-up" />
    </main>
  )
}
