import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function StepShell({
  eyebrow,
  title,
  description,
  children,
  footer,
  backTo = '/onboarding',
}: {
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  backTo?: string
}) {
  return (
    <div className="animate-fade-in">
      <Link to={backTo} className="mb-4 inline-flex items-center gap-1 text-sm text-stone hover:text-ink">
        ← Retour
      </Link>
      <div className="mb-6">
        {eyebrow && <p className="mb-1 text-xs font-medium uppercase tracking-wide text-magenta">{eyebrow}</p>}
        <h1 className="text-2xl font-medium sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-sm text-stone sm:text-base">{description}</p>}
      </div>
      <div className="space-y-6">{children}</div>
      {footer && (
        <div className="sticky bottom-0 -mx-4 mt-8 border-t border-mist bg-paper/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:mt-8 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
          {footer}
        </div>
      )}
    </div>
  )
}
