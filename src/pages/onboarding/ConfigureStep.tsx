import { useState } from 'react'
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepShell } from '../../components/onboarding/StepShell'
import { Button, MagentaButton } from '../../components/ui/Button'
import { useOnboarding } from '../../store/onboardingStore'
import { CONFIG_MODULES } from '../../data/modules'
import type { ModuleId } from '../../types'
import { useNavigate } from 'react-router-dom'

const CONDITIONAL_PROMPTS: Partial<Record<ModuleId, { question: string; placeholder: string }>> = {
  terrasse: { question: 'Combien de places avez-vous en terrasse ?', placeholder: 'ex : 20 places' },
  plusieurs_sites: { question: 'Combien d’établissements gérez-vous ?', placeholder: 'ex : 3 établissements' },
  reservations: { question: 'Quels sont vos horaires de réservation ?', placeholder: 'ex : 12h-14h30, 19h-22h30' },
  qr_codes: { question: 'Combien de tables souhaitez-vous équiper de QR codes ?', placeholder: 'ex : 12 tables' },
}

export default function ConfigureStep() {
  const { state, dispatch } = useOnboarding()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const navigate = useNavigate()
  const selected = new Set(state.selectedModules)

  function toggle(id: ModuleId) {
    const willSelect = !selected.has(id)
    dispatch({ type: 'TOGGLE_MODULE', id })
    if (willSelect) {
      dispatch({
        type: 'ADD_TASK',
        task: {
          id: `tsk_module_${id}`,
          category: 'configuration',
          label: `Configurer : ${CONFIG_MODULES.find((m) => m.id === id)?.label}`,
          status: 'a_commencer',
          owner: 'client',
          moduleId: id,
        },
      })
    }
  }

  const conditionalModules = CONFIG_MODULES.filter((m) => selected.has(m.id) && CONDITIONAL_PROMPTS[m.id])

  return (
    <OnboardingLayout>
      <StepShell
        eyebrow="Configuration de votre restaurant"
        title="Qu'est-ce qui correspond à votre restaurant ?"
        description="Sélectionnez ce qui existe déjà chez vous. Nous adaptons la suite du parcours en fonction de vos réponses — vous ne verrez que ce qui vous concerne."
        footer={
          <div className="flex items-center justify-between">
            <p className="text-sm text-stone">{selected.size} élément{selected.size > 1 ? 's' : ''} sélectionné{selected.size > 1 ? 's' : ''}</p>
            <MagentaButton onClick={() => navigate('/onboarding')}>Continuer</MagentaButton>
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {CONFIG_MODULES.map((m) => {
            const active = selected.has(m.id)
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggle(m.id)}
                aria-pressed={active}
                className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-colors ${
                  active ? 'border-magenta bg-[#FFF3FD]' : 'border-mist hover:border-ink'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm font-medium">{m.label}</span>
                  {active && <span aria-hidden="true" className="text-magenta">✓</span>}
                </div>
                <span className="text-xs text-stone">{m.description}</span>
              </button>
            )
          })}
        </div>

        {conditionalModules.length > 0 && (
          <div className="rounded-2xl border border-mist p-5">
            <p className="mb-4 text-sm font-medium">Quelques précisions, uniquement sur ce que vous avez sélectionné</p>
            <div className="space-y-4">
              {conditionalModules.map((m) => {
                const prompt = CONDITIONAL_PROMPTS[m.id]!
                return (
                  <div key={m.id}>
                    <label className="mb-1 block text-sm" htmlFor={`answer-${m.id}`}>
                      {prompt.question}
                    </label>
                    <input
                      id={`answer-${m.id}`}
                      type="text"
                      placeholder={prompt.placeholder}
                      value={answers[m.id] ?? ''}
                      onChange={(e) => setAnswers((a) => ({ ...a, [m.id]: e.target.value }))}
                      className="w-full rounded-xl border border-mist px-4 py-2.5 text-sm focus-visible:border-ink"
                    />
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 text-sm text-stone">
          {selected.has('pos') && <Button onClick={() => navigate('/onboarding/pos')}>Configurer le POS →</Button>}
          {selected.has('tpe') && <Button onClick={() => navigate('/onboarding/tpe')}>Configurer le TPE →</Button>}
          {selected.has('tips') && <Button onClick={() => navigate('/onboarding/tips')}>Configurer les Tips →</Button>}
        </div>
      </StepShell>
    </OnboardingLayout>
  )
}
