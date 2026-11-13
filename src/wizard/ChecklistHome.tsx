import type { Answers } from './types'
import { applicableSteps } from './progress'

export function ChecklistHome({
  a,
  completedSteps,
  onOpen,
}: {
  a: Answers
  completedSteps: string[]
  onOpen: (stepId: string) => void
}) {
  const steps = applicableSteps(a)
  const firstIncompleteIndex = steps.findIndex((s) => !completedSteps.includes(s.id))
  const activeIndex = firstIncompleteIndex === -1 ? steps.length : firstIncompleteIndex
  const allDone = activeIndex >= steps.length

  return (
    <>
      <p className="mb-1 text-xs uppercase tracking-wide text-stone">La Table du Canal</p>
      <h1 className="text-3xl">
        {allDone ? "You're all set" : "Let's get your restaurant ready"}
      </h1>
      <p className="mb-6 mt-2 text-stone">
        {allDone
          ? 'Every step is complete. You can still reopen any step to make changes.'
          : 'Go through each step in order. Completed steps stay editable.'}
      </p>

      <div className="space-y-2">
        {steps.map((step, i) => {
          const done = completedSteps.includes(step.id)
          const locked = i > activeIndex
          const active = i === activeIndex
          return (
            <button
              key={step.id}
              type="button"
              disabled={locked}
              onClick={() => onOpen(step.id)}
              aria-current={active ? 'step' : undefined}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors ${
                locked
                  ? 'cursor-not-allowed border-mist text-stone opacity-60'
                  : active
                    ? 'border-magenta'
                    : 'border-mist hover:border-ink'
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                    done ? 'bg-ink text-paper' : locked ? 'border border-stone' : 'border border-magenta text-magenta'
                  }`}
                >
                  {done ? '✓' : locked ? '🔒' : i + 1}
                </span>
                <span className="text-sm">{step.label}</span>
              </span>
              <span className="text-xs">
                {done ? <span className="underline">Edit</span> : locked ? 'Locked' : <span className="font-medium underline">Start</span>}
              </span>
            </button>
          )
        })}
      </div>
    </>
  )
}
