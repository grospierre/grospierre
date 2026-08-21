import { useState } from 'react'
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepShell } from '../../components/onboarding/StepShell'
import { DeviceCard } from '../../components/onboarding/DeviceCard'
import { Button, MagentaButton } from '../../components/ui/Button'
import { useOnboarding } from '../../store/onboardingStore'

const ORDER = ['commande', 'en_preparation', 'expedie', 'livre', 'a_configurer', 'test_requis', 'pret']

const CLIENT_ACTIONS = [
  { id: 'adresse', label: "Confirmer l'adresse de livraison" },
  { id: 'contact', label: 'Confirmer le contact de réception' },
  { id: 'tpeId', label: 'Fournir le TPE ID', input: true, placeholder: 'ex : TPE-88213' },
  { id: 'merchantId', label: 'Fournir le Merchant ID', input: true, placeholder: 'ex : MID-4471029' },
  { id: 'nepting', label: 'Fournir le code Nepting', input: true, placeholder: 'ex : NEP-0092' },
]

export default function TPEStep() {
  const { state, dispatch } = useOnboarding()
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [values, setValues] = useState<Record<string, string>>({})

  const furthestIndex = Math.max(...state.tpeDevices.map((d) => ORDER.indexOf(d.status)), 0)
  const sundayActions = [
    { label: 'Préparer le terminal', done: furthestIndex >= ORDER.indexOf('en_preparation') },
    { label: 'Expédier le matériel', done: furthestIndex >= ORDER.indexOf('expedie') },
    { label: 'Configurer le terminal', done: furthestIndex >= ORDER.indexOf('a_configurer') },
    { label: 'Activer la configuration', done: furthestIndex >= ORDER.indexOf('test_requis') },
    { label: 'Vérifier la connexion', done: furthestIndex >= ORDER.indexOf('pret') },
  ]

  const testDevice = state.tpeDevices.find((d) => d.status === 'test_requis')

  return (
    <OnboardingLayout>
      <StepShell
        eyebrow="Étape TPE"
        title="Préparons vos terminaux de paiement"
        description="Certaines actions sont de votre côté, d'autres sont prises en charge par sunday. Vous voyez où en est chaque terminal."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {state.tpeDevices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
          {state.tpeDevices.length === 0 && (
            <p className="text-sm text-stone">Aucun terminal pour le moment.</p>
          )}
        </div>

        {testDevice && (
          <div className="rounded-2xl border border-mist bg-mist/40 p-5">
            <p className="text-sm font-medium">{testDevice.name} est prêt à être testé.</p>
            <p className="mt-1 text-sm text-stone">Réalisez un paiement test pour valider la configuration.</p>
            <MagentaButton
              className="mt-3"
              onClick={() => dispatch({ type: 'SET_TPE_DEVICE_STATUS', id: testDevice.id, status: 'pret' })}
            >
              Lancer le test
            </MagentaButton>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-lg font-medium">Vos actions</h2>
            <div className="space-y-3">
              {CLIENT_ACTIONS.map((action) => (
                <div key={action.id} className="rounded-2xl border border-mist p-4">
                  <label className="flex items-start gap-3 text-sm">
                    <input
                      type="checkbox"
                      checked={!!checked[action.id]}
                      onChange={(e) => setChecked((c) => ({ ...c, [action.id]: e.target.checked }))}
                      className="mt-0.5 h-4 w-4"
                    />
                    <span>{action.label}</span>
                  </label>
                  {action.input && (
                    <input
                      value={values[action.id] ?? ''}
                      onChange={(e) => setValues((v) => ({ ...v, [action.id]: e.target.value }))}
                      placeholder={action.placeholder}
                      aria-label={action.label}
                      className="mt-2 w-full rounded-xl border border-mist px-3 py-2 text-sm focus-visible:border-ink"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-lg font-medium">Actions de sunday</h2>
            <div className="space-y-3">
              {sundayActions.map((action) => (
                <div key={action.label} className="flex items-center gap-3 rounded-2xl border border-mist p-4 text-sm">
                  <span aria-hidden="true" className={action.done ? 'text-[#2E5158]' : 'text-stone'}>
                    {action.done ? '✓' : '○'}
                  </span>
                  <span className={action.done ? '' : 'text-stone'}>{action.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Button onClick={() => dispatch({ type: 'SET_TASK_STATUS', id: 'tsk_tpe_addr', status: 'termine' })}>
          Enregistrer mes actions
        </Button>
      </StepShell>
    </OnboardingLayout>
  )
}
