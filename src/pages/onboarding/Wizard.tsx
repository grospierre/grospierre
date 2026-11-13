import { useEffect, useState } from 'react'
import { WizardShell } from '../../wizard/WizardShell'
import { ChecklistHome } from '../../wizard/ChecklistHome'
import { AIBubble } from '../../wizard/AIBubble'
import { STEPS } from '../../wizard/steps'
import { computePercent } from '../../wizard/progress'
import { EMPTY_STATE, type WizardState } from '../../wizard/types'
import { Button, MagentaButton } from '../../components/ui/Button'

const STORAGE_KEY = 'sunday_wizard_v2'

export default function Wizard() {
  const [state, setState] = useState<WizardState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        return { ...EMPTY_STATE, ...parsed, answers: { ...EMPTY_STATE.answers, ...parsed.answers } }
      }
    } catch {
      // ignore
    }
    return EMPTY_STATE
  })
  const [activeStepId, setActiveStepId] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // storage unavailable: prototype continues without persisting
    }
  }, [state])

  function set(patch: Partial<WizardState['answers']>) {
    setState((s) => ({ ...s, answers: { ...s.answers, ...patch } }))
  }

  function openStep(stepId: string) {
    setActiveStepId(stepId)
  }

  function validateAndClose() {
    if (!activeStepId) return
    setState((s) => ({
      ...s,
      completedSteps: s.completedSteps.includes(activeStepId) ? s.completedSteps : [...s.completedSteps, activeStepId],
    }))
    setActiveStepId(null)
  }

  const percent = computePercent(state.completedSteps, state.answers)
  const activeStep = STEPS.find((s) => s.id === activeStepId)

  return (
    <>
      <WizardShell
        percent={percent}
        footer={
          activeStep ? (
            <>
              <Button onClick={() => setActiveStepId(null)}>Back to checklist</Button>
              <MagentaButton onClick={validateAndClose}>
                {state.completedSteps.includes(activeStep.id) ? 'Save changes' : 'Validate step'}
              </MagentaButton>
            </>
          ) : undefined
        }
      >
        {activeStep ? (
          activeStep.render(state.answers, set)
        ) : (
          <ChecklistHome a={state.answers} completedSteps={state.completedSteps} onOpen={openStep} />
        )}
      </WizardShell>
      <AIBubble />
    </>
  )
}
