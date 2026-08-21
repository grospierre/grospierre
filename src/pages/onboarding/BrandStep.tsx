import { useRef, useState } from 'react'
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepShell } from '../../components/onboarding/StepShell'
import { Button } from '../../components/ui/Button'
import { useOnboarding } from '../../store/onboardingStore'

const PRIMARY_SWATCHES = ['#2D3482', '#2E5158', '#5A5D38', '#72430B', '#6F0C23', '#400F66', '#FF17E9']
const SECONDARY_SWATCHES = ['#000000', '#7193E9', '#8DD8A5', '#F3DF76', '#F0B680', '#E77171', '#D0ABED']

export default function BrandStep() {
  const { state, dispatch } = useOnboarding()
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile')
  const logoInput = useRef<HTMLInputElement>(null)

  function onLogoSelected(file: File | undefined) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      dispatch({ type: 'UPDATE_BRAND', patch: { logoDataUrl: String(reader.result) } })
    }
    reader.readAsDataURL(file)
  }

  return (
    <OnboardingLayout>
      <StepShell
        eyebrow="Étape Form"
        title="Donnez à votre espace votre style"
        description="Ajoutez votre logo, vos couleurs et vos photos. C'est ce que verront vos clients au moment de payer."
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-mist p-5">
              <p className="mb-3 text-sm font-medium">Logo</p>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-mist bg-mist/40">
                  {state.brand.logoDataUrl ? (
                    <img src={state.brand.logoDataUrl} alt="Logo de La Table du Canal" className="h-full w-full object-cover" />
                  ) : (
                    <span aria-hidden="true" className="text-xl">🏠</span>
                  )}
                </div>
                <input
                  ref={logoInput}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onLogoSelected(e.target.files?.[0])}
                />
                <Button onClick={() => logoInput.current?.click()}>Importer un logo</Button>
              </div>
            </div>

            <div className="rounded-2xl border border-mist p-5">
              <p className="mb-3 text-sm font-medium">Photos</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'UPDATE_BRAND', patch: { coverPhotoAdded: true } })}
                  className={`flex h-20 w-28 flex-col items-center justify-center gap-1 rounded-2xl border text-xs ${
                    state.brand.coverPhotoAdded ? 'border-magenta bg-[#FFF3FD]' : 'border-dashed border-stone text-stone hover:border-ink'
                  }`}
                >
                  <span aria-hidden="true">{state.brand.coverPhotoAdded ? '✓' : '📷'}</span>
                  Photo de couverture
                </button>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'UPDATE_BRAND', patch: { photosAdded: state.brand.photosAdded + 1 } })}
                  className="flex h-20 w-28 flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-stone text-xs text-stone hover:border-ink"
                >
                  <span aria-hidden="true">＋</span>
                  Ajouter une photo
                </button>
              </div>
              {state.brand.photosAdded > 0 && (
                <p className="mt-2 text-xs text-stone">{state.brand.photosAdded} photo{state.brand.photosAdded > 1 ? 's' : ''} ajoutée{state.brand.photosAdded > 1 ? 's' : ''}.</p>
              )}
            </div>

            <div className="rounded-2xl border border-mist p-5">
              <p className="mb-3 text-sm font-medium">Couleur principale</p>
              <div className="flex flex-wrap gap-2">
                {PRIMARY_SWATCHES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Choisir la couleur ${c}`}
                    aria-pressed={state.brand.primaryColor === c}
                    onClick={() => dispatch({ type: 'UPDATE_BRAND', patch: { primaryColor: c } })}
                    className={`h-9 w-9 rounded-full border-2 ${state.brand.primaryColor === c ? 'border-ink' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-mist p-5">
              <p className="mb-3 text-sm font-medium">Couleur secondaire</p>
              <div className="flex flex-wrap gap-2">
                {SECONDARY_SWATCHES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Choisir la couleur ${c}`}
                    aria-pressed={state.brand.secondaryColor === c}
                    onClick={() => dispatch({ type: 'UPDATE_BRAND', patch: { secondaryColor: c } })}
                    className={`h-9 w-9 rounded-full border-2 ${state.brand.secondaryColor === c ? 'border-ink' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-mist p-5">
              <p className="mb-3 text-sm font-medium">Style des boutons</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-pressed={state.brand.buttonStyle === 'pill'}
                  onClick={() => dispatch({ type: 'UPDATE_BRAND', patch: { buttonStyle: 'pill' } })}
                  className={`rounded-full border px-4 py-2 text-sm ${state.brand.buttonStyle === 'pill' ? 'border-ink' : 'border-mist'}`}
                >
                  Arrondi
                </button>
                <button
                  type="button"
                  aria-pressed={state.brand.buttonStyle === 'carre'}
                  onClick={() => dispatch({ type: 'UPDATE_BRAND', patch: { buttonStyle: 'carre' } })}
                  className={`rounded-md border px-4 py-2 text-sm ${state.brand.buttonStyle === 'carre' ? 'border-ink' : 'border-mist'}`}
                >
                  Carré
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-3 flex gap-2">
              <button
                type="button"
                aria-pressed={device === 'mobile'}
                onClick={() => setDevice('mobile')}
                className={`rounded-full border px-3 py-1.5 text-xs ${device === 'mobile' ? 'border-ink' : 'border-mist text-stone'}`}
              >
                Mobile
              </button>
              <button
                type="button"
                aria-pressed={device === 'desktop'}
                onClick={() => setDevice('desktop')}
                className={`rounded-full border px-3 py-1.5 text-xs ${device === 'desktop' ? 'border-ink' : 'border-mist text-stone'}`}
              >
                Desktop
              </button>
            </div>
            <BrandPreview device={device} />
          </div>
        </div>
      </StepShell>
    </OnboardingLayout>
  )
}

function BrandPreview({ device }: { device: 'mobile' | 'desktop' }) {
  const { state } = useOnboarding()
  const { brand } = state
  const radius = brand.buttonStyle === 'pill' ? '999px' : '10px'

  return (
    <div
      className={`mx-auto overflow-hidden rounded-3xl border border-mist bg-mist/30 p-3 ${
        device === 'mobile' ? 'max-w-[240px]' : 'max-w-full'
      }`}
    >
      <div className="rounded-2xl bg-paper p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-mist">
            {brand.logoDataUrl ? (
              <img src={brand.logoDataUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <span aria-hidden="true" className="text-sm">🏠</span>
            )}
          </div>
          <p className="text-sm font-medium">La Table du Canal</p>
        </div>

        <div
          className="mt-4 flex h-20 items-end rounded-xl p-3 text-xs text-white"
          style={{ backgroundColor: brand.secondaryColor }}
        >
          {brand.coverPhotoAdded ? 'Photo de couverture' : 'Aucune photo de couverture'}
        </div>

        <p className="mt-4 text-sm font-medium">Ajouter un pourboire ?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {['5 %', '10 %', '15 %'].map((t) => (
            <span key={t} className="rounded-full border border-mist px-3 py-1 text-xs">
              {t}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="mt-4 w-full py-2.5 text-sm font-medium text-white"
          style={{ backgroundColor: brand.primaryColor, borderRadius: radius }}
        >
          Payer 42,00 €
        </button>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-stone">
          <span aria-hidden="true">▦</span> QR code de table 4
        </div>
      </div>
    </div>
  )
}
