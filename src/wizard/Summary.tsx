import type { Answers } from './types'
import { SECTIONS, sectionStatusLabel, overallProgress } from './sections'

export function Summary({ a, onJump }: { a: Answers; onJump: (stepId: string) => void }) {
  const progress = overallProgress(a)
  const missing = SECTIONS.filter((s) => !s.isFilled(a)).length

  return (
    <>
      <p className="mb-1 text-xs uppercase tracking-wide text-stone">Summary</p>
      <h1 className="text-3xl">La Table du Canal at a glance</h1>
      <p className="mb-6 mt-2 text-stone">{missing} items left to complete. You can go back to any section.</p>

      <div className="mb-6 flex items-center justify-between rounded-xl bg-ink px-5 py-4 text-paper">
        <span>Overall progress</span>
        <span className="text-xl">{progress}%</span>
      </div>

      <div className="space-y-3">
        {SECTIONS.map((section) => {
          const status = sectionStatusLabel(section, a)
          const complete = status === 'Complete'
          return (
            <div key={section.id} className="rounded-xl border border-mist px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden="true" />
                  {section.label}
                </span>
                <span className="flex items-center gap-3 text-sm">
                  <span className={complete ? 'text-stone' : 'text-stone'}>{status}</span>
                  <button type="button" onClick={() => onJump(section.stepId)} className={complete ? 'underline' : 'font-medium underline'}>
                    {complete ? 'Edit' : 'Complete'}
                  </button>
                </span>
              </div>
              {section.requiredNote && <p className="mt-1 text-xs text-[#72430B]">{section.requiredNote}</p>}
              {section.subFields && (
                <div className="mt-2 space-y-1 border-t border-mist pt-2">
                  {section.subFields.map((f) => (
                    <div key={f.label} className="flex items-center justify-between pl-3.5 text-xs text-stone">
                      <span>{f.label}</span>
                      <span>{f.isFilled(a) ? 'Provided' : 'Missing'}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}
