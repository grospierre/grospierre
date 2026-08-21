import type { TPEStatus } from '../../types'

const STEPS: { id: TPEStatus; label: string }[] = [
  { id: 'commande', label: 'Commandé' },
  { id: 'en_preparation', label: 'En préparation' },
  { id: 'expedie', label: 'Expédié' },
  { id: 'livre', label: 'Livré' },
  { id: 'a_configurer', label: 'À configurer' },
  { id: 'test_requis', label: 'Test requis' },
  { id: 'pret', label: 'Prêt' },
]

export function TaskTimeline({ current }: { current: TPEStatus }) {
  const currentIndex = STEPS.findIndex((s) => s.id === current)
  return (
    <ol className="flex flex-col gap-0 sm:flex-row sm:items-start" aria-label="Suivi de votre terminal">
      {STEPS.map((step, i) => {
        const done = i < currentIndex
        const isCurrent = i === currentIndex
        return (
          <li key={step.id} className="flex flex-1 items-center sm:flex-col sm:items-center">
            <div className="flex items-center gap-2 sm:flex-col sm:gap-1.5">
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                  done ? 'bg-ink text-paper' : isCurrent ? 'border-2 border-magenta text-magenta' : 'border border-mist text-stone'
                }`}
              >
                {done ? '✓' : i + 1}
              </span>
              <span className={`text-xs ${isCurrent ? 'font-medium text-ink' : 'text-stone'}`}>
                {step.label}
                {isCurrent && <span className="sr-only"> (étape actuelle)</span>}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                aria-hidden="true"
                className={`mx-2 my-1 h-px flex-1 sm:mx-0 sm:my-2.5 sm:h-px sm:w-full ${done ? 'bg-ink' : 'bg-mist'}`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
