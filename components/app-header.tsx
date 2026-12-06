import Link from 'next/link'
import { SignOutButton } from '@/components/sign-out-button'

const NAV_LINKS = [
  { href: '/', label: 'Board' },
  { href: '/reports', label: 'Reports' },
  { href: '/import', label: 'Import' },
] as const

export function AppHeader({ email }: { email: string }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3">
        <Link href="/" className="font-mono text-sm font-medium tracking-tight">
          Ledger
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <span className="max-w-48 truncate text-xs text-muted-foreground">{email}</span>
          <SignOutButton />
        </div>
      </div>
    </header>
  )
}
