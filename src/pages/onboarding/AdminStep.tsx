import { useMemo, useState } from 'react'
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepShell } from '../../components/onboarding/StepShell'
import { DocumentUploader } from '../../components/onboarding/DocumentUploader'
import { Button, MagentaButton } from '../../components/ui/Button'
import { useOnboarding } from '../../store/onboardingStore'
import { MY_RESTAURANT } from '../../data/restaurant'
import { formatDate } from '../../lib/format'

const KNOWN_INFO = [
  { id: 'nom', label: 'Nom du restaurant', value: MY_RESTAURANT.name },
  { id: 'adresse', label: 'Adresse', value: MY_RESTAURANT.address },
  { id: 'produit', label: 'Produit', value: MY_RESTAURANT.products.join(' + ') },
  { id: 'pos', label: 'POS', value: MY_RESTAURANT.pos },
  { id: 'contact', label: 'Contact', value: `${MY_RESTAURANT.contactName} · ${MY_RESTAURANT.contactEmail}` },
  { id: 'date', label: 'Date cible', value: formatDate(MY_RESTAURANT.targetLaunchDate) },
]

interface FieldDef {
  id: string
  label: string
  help: string
  where: string
  initial: string
  placeholder?: string
}

const FIELDS: FieldDef[] = [
  {
    id: 'siren',
    label: 'Confirmez votre numéro SIREN',
    help: 'Ce numéro identifie votre entreprise auprès des administrations.',
    where: 'Vous le trouvez sur votre extrait KBIS ou sur infogreffe.fr.',
    initial: MY_RESTAURANT.siren ?? '',
  },
  {
    id: 'forme',
    label: 'Quelle est votre forme juridique ?',
    help: 'SARL, SAS, EURL... Elle figure sur vos statuts.',
    where: 'Vous la trouvez sur vos statuts ou votre KBIS.',
    initial: MY_RESTAURANT.formeJuridique ?? '',
  },
  {
    id: 'raison',
    label: 'Confirmez votre raison sociale',
    help: 'Le nom légal complet de votre société.',
    where: 'Vous le trouvez sur votre KBIS.',
    initial: MY_RESTAURANT.raisonSociale ?? '',
  },
  {
    id: 'representant',
    label: 'Qui est le représentant légal ?',
    help: "La personne qui signe au nom de l'entreprise.",
    where: 'Généralement le gérant ou le président de la société.',
    initial: MY_RESTAURANT.representantLegal ?? '',
  },
  {
    id: 'beneficiaires',
    label: 'Qui sont les bénéficiaires effectifs ?',
    help: 'Les personnes détenant plus de 25 % du capital ou des droits de vote.',
    where: "Cette information figure dans le registre des bénéficiaires effectifs, disponible sur infogreffe.fr.",
    initial: '',
    placeholder: 'ex : Camille Bertrand — 100 %',
  },
]

function KnownInfoCard({ label, value }: { label: string; value: string }) {
  const [status, setStatus] = useState<'a_verifier' | 'confirme' | 'signale'>('a_verifier')
  const [editing, setEditing] = useState(false)
  const [localValue, setLocalValue] = useState(value)

  return (
    <div className="rounded-2xl border border-mist p-4">
      <p className="text-xs text-stone">{label}</p>
      {editing ? (
        <div className="mt-2 flex flex-col gap-2">
          <input
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            className="rounded-xl border border-mist px-3 py-2 text-sm focus-visible:border-ink"
          />
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setEditing(false)
                setStatus('confirme')
              }}
              className="px-4 py-1.5 text-xs"
            >
              Enregistrer
            </Button>
            <Button onClick={() => setEditing(false)} className="px-4 py-1.5 text-xs">
              Annuler
            </Button>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm font-medium">{localValue}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {status !== 'confirme' && (
              <button
                type="button"
                onClick={() => setStatus('confirme')}
                className="rounded-full border border-mist px-3 py-1 text-xs hover:border-ink"
              >
                Confirmer
              </button>
            )}
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-full border border-mist px-3 py-1 text-xs hover:border-ink"
            >
              Modifier
            </button>
            {status !== 'signale' && (
              <button
                type="button"
                onClick={() => setStatus('signale')}
                className="rounded-full border border-mist px-3 py-1 text-xs hover:border-ink"
              >
                Signaler une erreur
              </button>
            )}
          </div>
          {status === 'confirme' && <p className="mt-2 text-xs text-[#2E5158]">✓ Confirmé</p>}
          {status === 'signale' && <p className="mt-2 text-xs text-[#72430B]">Merci, un onboarding specialist va vérifier ce point.</p>}
        </>
      )}
    </div>
  )
}

function ProgressiveFields() {
  const { state, dispatch } = useOnboarding()
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(FIELDS.map((f) => [f.id, f.initial])),
  )
  const [showHelp, setShowHelp] = useState(false)
  const remaining = useMemo(
    () => FIELDS.filter((f) => !state.adminFieldsConfirmed[f.id]),
    [state.adminFieldsConfirmed],
  )
  const current = remaining[0]

  if (!current) {
    return (
      <div className="rounded-2xl border border-mist p-5">
        <p className="text-sm font-medium">✓ Toutes vos informations administratives sont à jour.</p>
        <p className="mt-1 text-sm text-stone">Merci. Il ne reste plus que vos documents à finaliser.</p>
      </div>
    )
  }

  const completedCount = FIELDS.length - remaining.length

  return (
    <div className="rounded-2xl border border-mist p-5">
      <p className="mb-3 text-xs text-stone">
        Question {completedCount + 1} sur {FIELDS.length}
      </p>
      <label htmlFor={`field-${current.id}`} className="block text-base font-medium">
        {current.label}
      </label>
      <p className="mt-1 text-sm text-stone">{current.help}</p>
      <input
        id={`field-${current.id}`}
        value={values[current.id]}
        placeholder={current.placeholder}
        onChange={(e) => setValues((v) => ({ ...v, [current.id]: e.target.value }))}
        className="mt-3 w-full rounded-xl border border-mist px-4 py-2.5 text-sm focus-visible:border-ink"
      />
      <button
        type="button"
        onClick={() => setShowHelp((s) => !s)}
        className="mt-2 text-xs text-stone underline hover:text-ink"
        aria-expanded={showHelp}
      >
        Où trouver cette information ?
      </button>
      {showHelp && <p className="mt-2 rounded-xl bg-mist/60 p-3 text-xs text-stone">{current.where}</p>}

      <div className="mt-4">
        <MagentaButton
          disabled={!values[current.id]}
          onClick={() => {
            dispatch({ type: 'CONFIRM_FIELD', field: current.id })
            setShowHelp(false)
          }}
        >
          Continuer
        </MagentaButton>
      </div>
    </div>
  )
}

export default function AdminStep() {
  const { state } = useOnboarding()

  return (
    <OnboardingLayout>
      <StepShell
        eyebrow="Étape Admin"
        title="Vérifiez les informations que nous avons déjà."
        description="Nous avons récupéré ces informations à la signature. Confirmez-les ou modifiez-les si besoin."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {KNOWN_INFO.map((info) => (
            <KnownInfoCard key={info.id} label={info.label} value={info.value} />
          ))}
        </div>

        <div>
          <h2 className="mb-3 text-lg font-medium">Informations à compléter</h2>
          <ProgressiveFields />
        </div>

        <div>
          <h2 className="mb-1 text-lg font-medium">Vos documents</h2>
          <p className="mb-3 text-sm text-stone">Glissez vos fichiers ou prenez-les en photo depuis votre téléphone.</p>
          <DocumentUploader documents={state.documents} />
        </div>
      </StepShell>
    </OnboardingLayout>
  )
}
