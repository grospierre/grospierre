import { useState } from 'react'
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepShell } from '../../components/onboarding/StepShell'
import { MagentaButton } from '../../components/ui/Button'
import { useOnboarding } from '../../store/onboardingStore'
import type { TipsConfig } from '../../store/onboardingStore'

const REPARTITION_OPTIONS: { id: TipsConfig['repartition']; label: string; description: string }[] = [
  { id: 'egale', label: 'Répartition égale', description: 'Le pourboire est partagé également entre tous.' },
  { id: 'par_service', label: 'Par service', description: 'Le pourboire revient à l\'équipe présente sur le service.' },
  { id: 'individuelle', label: 'Individuelle', description: 'Le pourboire revient à la personne qui a encaissé.' },
]

const TIP_OPTIONS = ['5 %', '10 %', '15 %', 'Montant libre', 'Pas maintenant']

export default function TipsStep() {
  const { state, dispatch } = useOnboarding()
  const [newMember, setNewMember] = useState('')
  const [previewChoice, setPreviewChoice] = useState<string | null>(null)

  return (
    <OnboardingLayout>
      <StepShell
        eyebrow="Étape Configuration"
        title="Configurez les pourboires"
        description="Définissez qui reçoit les pourboires et comment ils sont répartis dans votre équipe."
      >
        <div className="rounded-2xl border border-mist p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Activer les pourboires à table</p>
              <p className="text-sm text-stone">Vos clients pourront ajouter un pourboire au moment de payer.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={state.tips.activated}
              onClick={() => dispatch({ type: 'UPDATE_TIPS', patch: { activated: !state.tips.activated } })}
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${state.tips.activated ? 'bg-magenta' : 'bg-mist'}`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-paper transition-transform ${state.tips.activated ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>
        </div>

        {state.tips.activated && (
          <div className="animate-fade-in space-y-6">
            <div className="rounded-2xl border border-mist p-5">
              <label htmlFor="responsable" className="mb-2 block text-sm font-medium">
                Responsable des pourboires
              </label>
              <select
                id="responsable"
                value={state.tips.responsable}
                onChange={(e) => dispatch({ type: 'UPDATE_TIPS', patch: { responsable: e.target.value } })}
                className="w-full rounded-xl border border-mist px-4 py-2.5 text-sm"
              >
                {state.tips.team.map((member) => (
                  <option key={member} value={member}>
                    {member}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-2xl border border-mist p-5">
              <p className="mb-3 text-sm font-medium">Équipe</p>
              <ul className="mb-3 space-y-2">
                {state.tips.team.map((member) => (
                  <li key={member} className="flex items-center justify-between rounded-xl bg-mist/50 px-3 py-2 text-sm">
                    {member}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <input
                  value={newMember}
                  onChange={(e) => setNewMember(e.target.value)}
                  placeholder="Nom du collaborateur"
                  aria-label="Nom du collaborateur à ajouter"
                  className="flex-1 rounded-xl border border-mist px-3 py-2 text-sm focus-visible:border-ink"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newMember.trim()) return
                    dispatch({ type: 'UPDATE_TIPS', patch: { team: [...state.tips.team, newMember.trim()] } })
                    setNewMember('')
                  }}
                  className="rounded-full border border-mist px-4 py-2 text-sm hover:border-ink"
                >
                  Ajouter
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-mist p-5">
              <p className="mb-3 text-sm font-medium">Règles de répartition</p>
              <div className="space-y-2">
                {REPARTITION_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${
                      state.tips.repartition === opt.id ? 'border-magenta bg-[#FFF3FD]' : 'border-mist'
                    }`}
                  >
                    <input
                      type="radio"
                      name="repartition"
                      checked={state.tips.repartition === opt.id}
                      onChange={() => dispatch({ type: 'UPDATE_TIPS', patch: { repartition: opt.id } })}
                      className="mt-0.5"
                    />
                    <span>
                      <span className="block text-sm font-medium">{opt.label}</span>
                      <span className="block text-xs text-stone">{opt.description}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium">Aperçu de l'écran de paiement</p>
              <div className="mx-auto max-w-xs rounded-2xl border border-mist p-5">
                <p className="text-center text-sm font-medium">Ajouter un pourboire ?</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {TIP_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPreviewChoice(opt)}
                      className={`rounded-full border px-3 py-2 text-xs ${
                        previewChoice === opt ? 'border-magenta bg-[#FFF3FD]' : 'border-mist'
                      } ${opt === 'Pas maintenant' ? 'col-span-2' : ''}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <MagentaButton
              onClick={() => dispatch({ type: 'SET_TASK_STATUS', id: 'tsk_tips', status: 'termine' })}
            >
              Terminer l'étape
            </MagentaButton>
          </div>
        )}
      </StepShell>
    </OnboardingLayout>
  )
}
