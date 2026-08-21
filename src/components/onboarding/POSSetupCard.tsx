import { useState } from 'react'
import { Button, MagentaButton } from '../ui/Button'
import type { POSConnection } from '../../types'

const STEPS = [
  "Ouvrez votre back-office L'Addition.",
  'Ouvrez les intégrations.',
  'Sélectionnez sunday.',
  'Activez la connexion.',
  'Revenez confirmer ici.',
]

export function POSSetupCard({
  connection,
  onSeenInstructions,
  onConfirm,
}: {
  connection: POSConnection
  onSeenInstructions: () => void
  onConfirm: () => void
}) {
  const [showInstructions, setShowInstructions] = useState(false)

  if (showInstructions) {
    return (
      <div className="animate-fade-in rounded-2xl border border-mist p-6">
        <p className="mb-1 text-xs uppercase tracking-wide text-stone">Instructions</p>
        <h3 className="mb-4 text-lg font-medium">Connectez {connection.provider} à sunday</h3>
        <div className="mb-5 flex h-28 items-center justify-center rounded-2xl bg-mist/60 text-4xl" aria-hidden="true">
          🖥️
        </div>
        <ol className="space-y-3">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-medium text-paper">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => setShowInstructions(false)}>Retour</Button>
          <MagentaButton
            onClick={() => {
              onSeenInstructions()
              setShowInstructions(false)
            }}
          >
            Terminé
          </MagentaButton>
          <Button onClick={() => alert('Un onboarding specialist vous recontacte sous peu. (Simulation)')}>
            Demander de l'aide
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-mist p-6">
      <p className="mb-1 text-xs uppercase tracking-wide text-stone">Votre caisse</p>
      <h3 className="mb-4 text-lg font-medium">Connectez votre POS</h3>
      <p className="mb-4 text-sm text-stone">
        Votre restaurant utilise <span className="font-medium text-ink">{connection.provider}</span>. Suivez les
        instructions pour connecter votre caisse à sunday.
      </p>

      <div className="mb-5 flex items-center gap-2 rounded-xl bg-mist/60 px-3 py-2 text-sm">
        {connection.status === 'confirmee' ? (
          <>
            <span aria-hidden="true">✓</span> Connexion confirmée
          </>
        ) : connection.status === 'en_attente' ? (
          <>
            <span aria-hidden="true" className="animate-pulse-soft">◐</span> Connexion en attente
          </>
        ) : (
          <>
            <span aria-hidden="true">○</span> Pas encore connectée
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setShowInstructions(true)}>Voir les instructions</Button>
        {connection.status !== 'confirmee' && (
          <MagentaButton onClick={onConfirm}>Simuler : connexion confirmée</MagentaButton>
        )}
      </div>
    </div>
  )
}
