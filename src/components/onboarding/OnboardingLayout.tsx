import type { ReactNode } from 'react'
import { OnboardingHeader } from './OnboardingHeader'

export function OnboardingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-paper pb-24">
      <OnboardingHeader />
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">{children}</main>
    </div>
  )
}
