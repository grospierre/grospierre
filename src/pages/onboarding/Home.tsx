import { Link } from 'react-router-dom'
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepCard } from '../../components/onboarding/StepCard'
import { RestaurantScene } from '../../components/onboarding/RestaurantScene'
import { MagentaButton } from '../../components/ui/Button'
import { useOnboarding } from '../../store/onboardingStore'
import { MY_RESTAURANT, ONBOARDING_STEPS } from '../../data/restaurant'
import { formatDate, daysUntil } from '../../lib/format'

const NEXT_STEP_COPY: Record<string, string> = {
  admin: "Vérifiez vos informations légales pour continuer.",
  form: 'Importez votre menu pour avancer vers la Configuration.',
  tpe: 'Confirmez la livraison de vos terminaux.',
  configuration: 'Connectez votre POS pour finir la configuration.',
}

export default function Home() {
  const { stepProgress, globalProgress, remainingActions } = useOnboarding()
  const days = daysUntil(MY_RESTAURANT.targetLaunchDate)
  const nextStep = ONBOARDING_STEPS.find((s) => stepProgress[s.id] < 100) ?? ONBOARDING_STEPS[0]
  const etaMinutes = ONBOARDING_STEPS.filter((s) => stepProgress[s.id] < 100).reduce((sum, s) => sum + s.etaMinutes, 0)

  return (
    <OnboardingLayout>
      <section className="animate-fade-in">
        <p className="text-sm font-medium text-magenta">Bienvenue chez sunday</p>
        <h1 className="mt-1 text-3xl font-medium sm:text-4xl">Votre restaurant est presque prêt.</h1>
        <p className="mt-3 max-w-xl text-stone">
          4 étapes pour être prêt à lancer votre restaurant. {NEXT_STEP_COPY[nextStep.id]}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Date cible" value={formatDate(MY_RESTAURANT.targetLaunchDate)} sub={days >= 0 ? `dans ${days} jours` : 'dépassée'} />
          <Stat label="Avancement" value={`${globalProgress}%`} sub="de votre dossier" />
          <Stat label="Actions restantes" value={String(remainingActions)} sub="de votre côté" />
          <Stat label="Temps estimé" value={`~${etaMinutes} min`} sub="pour tout terminer" />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <MagentaButton onClick={() => (window.location.href = nextStep.href)} className="sm:w-auto">
            Reprendre l'onboarding
          </MagentaButton>
          <Link to={nextStep.href} className="text-sm text-stone underline hover:text-ink sm:hidden">
            Aller directement à {nextStep.title}
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-medium">Les 4 étapes</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ONBOARDING_STEPS.map((step) => (
            <StepCard key={step.id} step={step} status={step.status} progress={stepProgress[step.id]} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-lg font-medium">Votre restaurant</h2>
          <p className="text-sm text-stone">Cliquez sur une zone pour voir son statut</p>
        </div>
        <RestaurantScene />
      </section>
    </OnboardingLayout>
  )
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-mist p-4">
      <p className="text-xs text-stone">{label}</p>
      <p className="mt-1 text-xl font-medium">{value}</p>
      <p className="text-xs text-stone">{sub}</p>
    </div>
  )
}
