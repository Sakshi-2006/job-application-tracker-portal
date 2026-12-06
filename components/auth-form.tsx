'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { type FormEvent, useState } from 'react'
import { FormField } from '@/components/form-field'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { inputClassName, panelClassName } from '@/lib/ui'

const MIN_PASSWORD_LENGTH = 8

const COPY = {
  'sign-in': {
    title: 'Sign in',
    description: 'Pick up where you left off.',
    submit: 'Sign in',
    switchText: 'New here?',
    switchHref: '/sign-up',
    switchLabel: 'Create an account',
    failure: 'That email and password do not match.',
  },
  'sign-up': {
    title: 'Create your account',
    description: 'Track every application in one place.',
    submit: 'Create account',
    switchText: 'Already have an account?',
    switchHref: '/sign-in',
    switchLabel: 'Sign in',
    failure: 'We could not create that account. Check the details and try again.',
  },
} as const

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)
  const copy = COPY[mode]
  const isSignUp = mode === 'sign-up'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const name = String(formData.get('name') ?? '').trim()

    setIsPending(true)
    setError(null)

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ email, password, name: name || email.split('@')[0] })
        : await authClient.signIn.email({ email, password })

      if (result.error) {
        setError(copy.failure)
        return
      }

      router.push('/')
      router.refresh()
    } catch {
      setError('Something went wrong. Try again in a moment.')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <section aria-labelledby="auth-title" className={`${panelClassName} w-full max-w-sm`}>
      <div className="flex flex-col gap-1">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Ledger</p>
        <h1 id="auth-title" className="text-xl font-semibold text-balance">
          {copy.title}
        </h1>
        <p className="text-sm text-muted-foreground">{copy.description}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {isSignUp && (
          <FormField id="auth-name" label="Name">
            <input id="auth-name" name="name" autoComplete="name" className={inputClassName} />
          </FormField>
        )}
        <FormField id="auth-email" label="Email">
          <input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClassName}
          />
        </FormField>
        <FormField id="auth-password" label="Password">
          <input
            id="auth-password"
            name="password"
            type="password"
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            minLength={isSignUp ? MIN_PASSWORD_LENGTH : undefined}
            required
            className={inputClassName}
          />
        </FormField>
        {isSignUp && (
          <p className="text-xs text-muted-foreground">
            Use at least {MIN_PASSWORD_LENGTH} characters.
          </p>
        )}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Please wait...' : copy.submit}
        </Button>
      </form>

      <p className="text-sm text-muted-foreground">
        {copy.switchText}{' '}
        <Link href={copy.switchHref} className="text-foreground underline underline-offset-4">
          {copy.switchLabel}
        </Link>
      </p>
    </section>
  )
}
