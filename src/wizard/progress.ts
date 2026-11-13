import { STEPS } from './steps'
import type { Answers } from './types'

export function applicableSteps(a: Answers) {
  return STEPS.filter((s) => s.isApplicable(a))
}

export function progressSteps(a: Answers) {
  return applicableSteps(a).filter((s) => !s.excludeFromProgress)
}

export function computePercent(completedSteps: string[], a: Answers): number {
  const steps = progressSteps(a)
  if (steps.length === 0) return 0
  const done = steps.filter((s) => completedSteps.includes(s.id)).length
  return Math.round((done / steps.length) * 100)
}
