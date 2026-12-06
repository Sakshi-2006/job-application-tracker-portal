import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { labelClassName } from '@/lib/ui'

type FormFieldProps = {
  id: string
  label: string
  className?: string
  children: ReactNode
}

export function FormField({ id, label, className, children }: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
      {children}
    </div>
  )
}
