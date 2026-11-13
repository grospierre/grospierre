import { useEffect, useState } from 'react'
import { WizardShell } from '../../wizard/WizardShell'
import { STEPS } from '../../wizard/steps'
import { Summary } from '../../wizard/Summary'
import { EMPTY_ANSWERS, type Answers } from '../../wizard/types'
import { overallProgress } from '../../wizard/sections'
import { MagentaButton, Button } from '../../components/ui/Button'

const STORAGE_KEY = 'sunday_wizard_v1'
const TOTAL_STEPS = STEPS.length + 1

export default function Wizard() {
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) return { ...EMPTY_ANSWERS, ...JSON.parse(raw) }
    } catch {
      // ignore
    }
    return EMPTY_ANSWERS
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
    } catch {
      // storage unavailable: prototype continues without persisting
    }
  }, [answers])

  function set(patch: Partial<Answers>) {
    setAnswers((a) => ({ ...a, ...patch }))
  }

  function jumpToStep(stepId: string) {
    const idx = STEPS.findIndex((s) => s.id === stepId)
    if (idx >= 0) setStepIndex(idx)
  }

  const onSummary = stepIndex >= STEPS.length
  const current = STEPS[stepIndex]
  const percent = overallProgress(answers)
  const sectionLabel = onSummary ? 'Summary' : current.section

  const footer = stepIndex === 0 ? (
    <div className="ml-auto">
      <MagentaButton onClick={() => setStepIndex(1)}>Get started</MagentaButton>
    </div>
  ) : (
    <>
      <Button onClick={() => setStepIndex((i) => Math.max(0, i - 1))}>Back</Button>
      {!onSummary && (
        <MagentaButton onClick={() => setStepIndex((i) => Math.min(TOTAL_STEPS - 1, i + 1))}>
          Next
        </MagentaButton>
      )}
    </>
  )

  return (
    <WizardShell
      sectionLabel={sectionLabel}
      stepNumber={stepIndex + 1}
      totalSteps={TOTAL_STEPS}
      percent={percent}
      footer={footer}
    >
      {onSummary ? <Summary a={answers} onJump={jumpToStep} /> : current.render(answers, set)}
    </WizardShell>
  )
}
