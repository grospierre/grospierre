import type { ReactNode } from 'react'

export function LoadingState({ label = 'Chargement...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center" role="status" aria-live="polite">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-mist border-t-ink" aria-hidden="true" />
      <p className="text-sm text-stone">{label}</p>
    </div>
  )
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-mist bg-mist/40 px-6 py-14 text-center">
      <h3 className="text-base font-medium">{title}</h3>
      {description && <p className="max-w-sm text-sm text-stone">{description}</p>}
      {action}
    </div>
  )
}

export function ErrorState({
  title = "Une erreur est survenue",
  description,
  action,
}: {
  title?: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#E77171] bg-[#FBEAEA] px-6 py-14 text-center"
      role="alert"
    >
      <h3 className="text-base font-medium text-[#6F0C23]">{title}</h3>
      {description && <p className="max-w-sm text-sm text-[#6F0C23]">{description}</p>}
      {action}
    </div>
  )
}
