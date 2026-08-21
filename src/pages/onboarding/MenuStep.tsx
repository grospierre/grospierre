import { useState } from 'react'
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepShell } from '../../components/onboarding/StepShell'
import { Button, MagentaButton } from '../../components/ui/Button'
import { LoadingState } from '../../components/ui/States'
import { useOnboarding } from '../../store/onboardingStore'
import type { MenuCategory } from '../../data/menu'

const IMPORT_MODES = [
  { id: 'pdf', label: 'PDF', icon: '📄', hint: 'Votre carte au format PDF' },
  { id: 'excel', label: 'Excel', icon: '📊', hint: 'Un tableur avec vos plats et prix' },
  { id: 'photo', label: 'Photo', icon: '📷', hint: 'Une photo de votre carte' },
  { id: 'pos', label: 'Depuis votre POS', icon: '🖥️', hint: "Import direct depuis L'Addition" },
]

export default function MenuStep() {
  const { state, dispatch } = useOnboarding()
  const [importing, setImporting] = useState(false)
  const [showFinalPreview, setShowFinalPreview] = useState(false)

  function startImport() {
    setImporting(true)
    setTimeout(() => {
      dispatch({ type: 'IMPORT_MENU' })
      dispatch({ type: 'SET_TASK_STATUS', id: 'tsk_menu', status: 'termine' })
      setImporting(false)
    }, 1700)
  }

  function updateItem(catId: string, itemId: string, patch: Partial<MenuCategory['items'][number]>) {
    const updated = state.menu.map((cat) =>
      cat.id === catId
        ? { ...cat, items: cat.items.map((it) => (it.id === itemId ? { ...it, ...patch } : it)) }
        : cat,
    )
    dispatch({ type: 'UPDATE_MENU', menu: updated })
  }

  return (
    <OnboardingLayout>
      <StepShell
        eyebrow="Étape Form"
        title="Importez votre menu"
        description="Pas besoin de tout ressaisir à la main. Importez votre carte, nous préparons un premier aperçu que vous pourrez ajuster."
      >
        {!state.menuImported && !importing && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {IMPORT_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={startImport}
                className="flex flex-col items-start gap-2 rounded-2xl border border-mist p-4 text-left hover:border-ink"
              >
                <span className="text-xl" aria-hidden="true">{mode.icon}</span>
                <span className="text-sm font-medium">{mode.label}</span>
                <span className="text-xs text-stone">{mode.hint}</span>
              </button>
            ))}
            <div
              className="col-span-2 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-stone p-6 text-center sm:col-span-4"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                startImport()
              }}
            >
              <p className="text-sm text-stone">Ou glissez-déposez un fichier ici</p>
            </div>
          </div>
        )}

        {importing && <LoadingState label="Lecture de votre menu" />}

        {state.menuImported && !importing && (
          <div className="animate-fade-in space-y-6">
            <div className="rounded-2xl bg-mist/60 p-4 text-sm">
              Votre menu est importé. Vérifiez les informations avant de continuer.
              <span className="mt-1 block text-xs text-stone">
                La lecture automatique est simulée dans ce prototype.
              </span>
            </div>

            {state.menu.map((cat) => (
              <div key={cat.id}>
                <h3 className="mb-2 text-sm font-medium text-magenta">{cat.name}</h3>
                <div className="space-y-2">
                  {cat.items.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-mist p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex-1 space-y-2">
                          <input
                            value={item.name}
                            onChange={(e) => updateItem(cat.id, item.id, { name: e.target.value })}
                            aria-label={`Nom du plat ${item.name}`}
                            className="w-full rounded-lg border border-transparent px-2 py-1 text-sm font-medium hover:border-mist focus-visible:border-ink"
                          />
                          <input
                            value={item.description}
                            onChange={(e) => updateItem(cat.id, item.id, { description: e.target.value })}
                            aria-label={`Description du plat ${item.name}`}
                            className="w-full rounded-lg border border-transparent px-2 py-1 text-xs text-stone hover:border-mist focus-visible:border-ink"
                          />
                          {item.allergens.length > 0 && (
                            <p className="px-2 text-xs text-stone">Allergènes : {item.allergens.join(', ')}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1 sm:w-24">
                          <input
                            type="number"
                            step="0.5"
                            value={item.price}
                            onChange={(e) => updateItem(cat.id, item.id, { price: Number(e.target.value) })}
                            aria-label={`Prix du plat ${item.name}`}
                            className="w-16 rounded-lg border border-mist px-2 py-1 text-right text-sm focus-visible:border-ink"
                          />
                          <span className="text-sm text-stone">€</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setShowFinalPreview((s) => !s)}>
                {showFinalPreview ? "Masquer l'aperçu client" : "Voir l'aperçu client"}
              </Button>
              <MagentaButton onClick={() => alert('Menu enregistré. (Simulation)')}>Terminer l'étape</MagentaButton>
            </div>

            {showFinalPreview && (
              <div className="animate-fade-in rounded-2xl border border-mist bg-mist/30 p-5">
                <p className="mb-3 text-xs uppercase tracking-wide text-stone">Aperçu du menu côté client</p>
                <div className="mx-auto max-w-sm rounded-2xl border border-mist bg-paper p-4">
                  <p className="text-center text-sm font-medium">La Table du Canal</p>
                  {state.menu.map((cat) => (
                    <div key={cat.id} className="mt-4">
                      <p className="text-xs font-medium text-magenta">{cat.name}</p>
                      {cat.items.map((item) => (
                        <div key={item.id} className="mt-2 flex justify-between text-xs">
                          <span>{item.name}</span>
                          <span>{item.price.toFixed(2)} €</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </StepShell>
    </OnboardingLayout>
  )
}
