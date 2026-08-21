import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout'
import { StepShell } from '../../components/onboarding/StepShell'
import { POSSetupCard } from '../../components/onboarding/POSSetupCard'
import { useOnboarding } from '../../store/onboardingStore'

export default function POSStep() {
  const { state, dispatch } = useOnboarding()

  return (
    <OnboardingLayout>
      <StepShell
        eyebrow="Étape Configuration"
        title="Connectez votre POS"
        description="Votre caisse et sunday doivent se parler pour que vos paiements et votre menu restent synchronisés."
      >
        <POSSetupCard
          connection={state.pos.connection}
          onSeenInstructions={() => {
            dispatch({ type: 'UPDATE_POS', patch: { instructionsSeen: true } })
            if (state.pos.connection.status === 'non_connecte') {
              dispatch({ type: 'UPDATE_POS', patch: { connection: { ...state.pos.connection, status: 'en_attente' } } })
            }
          }}
          onConfirm={() => {
            dispatch({ type: 'UPDATE_POS', patch: { connection: { ...state.pos.connection, status: 'confirmee' } } })
            dispatch({ type: 'SET_TASK_STATUS', id: 'tsk_pos', status: 'termine' })
          }}
        />
      </StepShell>
    </OnboardingLayout>
  )
}
