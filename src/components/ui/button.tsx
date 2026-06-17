import * as React from 'react'

import { cn } from '../../lib/utils'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm'
}


export function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 disabled:pointer-events-none disabled:opacity-50',
        'shadow-sm',

        variant === 'default' &&
          'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500',
        variant === 'outline' &&
          'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus-visible:ring-primary-500',
        variant === 'ghost' &&
          'bg-transparent text-slate-900 hover:bg-slate-50 focus-visible:ring-primary-400',
        size === 'sm' && 'h-8 px-3',
        size === 'default' && 'h-10 px-4',
        className,
      )}
      {...props}
    />
  )
}

