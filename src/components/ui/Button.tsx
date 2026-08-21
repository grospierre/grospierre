import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:bg-black/80 disabled:bg-stone disabled:text-paper',
  secondary: 'bg-transparent text-ink border border-ink hover:bg-mist',
  ghost: 'bg-transparent text-ink hover:bg-mist border border-transparent',
}

export function Button({ variant = 'secondary', className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function MagentaButton({ className = '', children, ...rest }: Omit<ButtonProps, 'variant'>) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-magenta px-5 py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-40 ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
