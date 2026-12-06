'use client'

import type { ComponentProps } from 'react'
import { SubmitButton } from '@/components/submit-button'

type ConfirmSubmitButtonProps = ComponentProps<typeof SubmitButton> & {
  message: string
}

export function ConfirmSubmitButton({ message, onClick, ...props }: ConfirmSubmitButtonProps) {
  return (
    <SubmitButton
      {...props}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault()
        onClick?.(event)
      }}
    />
  )
}
