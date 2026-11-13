import type { ReactNode } from 'react'
import { WizardLogo } from './ui'

export function WizardShell({
  percent,
  children,
  footer,
}: {
  percent: number
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="min-h-dvh bg-paper pb-24">
      <header className="sticky top-0 z-20 bg-paper">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-0">
          <WizardLogo />
          <button type="button" className="text-sm text-stone hover:text-ink">
            Save and exit
          </button>
        </div>
        <div className="h-1 w-full bg-mist" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Overall progress">
          <div className="h-full bg-magenta transition-[width] duration-300" style={{ width: `${percent}%` }} />
        </div>
        <div className="mx-auto flex max-w-3xl items-center justify-end px-4 py-2 text-sm text-stone sm:px-0">
          <span>{percent}% complete</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-0">{children}</main>

      {footer && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-mist bg-paper">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-0">{footer}</div>
        </div>
      )}
    </div>
  )
}
