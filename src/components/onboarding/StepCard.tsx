import { Link } from 'react-router-dom'
import type { OnboardingStep, Status } from '../../types'
import { StatusBadge } from '../ui/StatusBadge'
import { ProgressBar } from '../ui/ProgressBar'

const STEP_ICON: Record<OnboardingStep['id'], string> = {
  admin: '📋',
  form: '🍽️',
  tpe: '💳',
  configuration: '⚙️',
}

export function StepCard({ step, status, progress }: { step: OnboardingStep; status: Status; progress: number }) {
  return (
    <Link
      to={step.href}
      className="group flex flex-col gap-3 rounded-2xl border border-mist p-5 transition-colors hover:border-ink focus-visible:border-ink"
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-lg"
          aria-hidden="true"
        >
          {STEP_ICON[step.id]}
        </span>
        <StatusBadge status={status} compact />
      </div>
      <div>
        <h3 className="text-base font-medium">{step.title}</h3>
        <p className="mt-0.5 text-sm text-stone">{step.description}</p>
      </div>
      <ProgressBar value={progress} label={`Progression de l'étape ${step.title}`} />
      <div className="flex items-center justify-between text-xs text-stone">
        <span>{progress}% terminé</span>
        <span>~{step.etaMinutes} min</span>
      </div>
      <p className="text-sm font-medium underline-offset-2 group-hover:underline">{step.nextAction} →</p>
    </Link>
  )
}
