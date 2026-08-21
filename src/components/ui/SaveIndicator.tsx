import { useEffect, useRef, useState } from 'react'
import type { SaveState } from '../../store/onboardingStore'

const ICONS: Record<SaveState | 'reconnected', string> = {
  saving: '◐',
  saved: '✓',
  unsaved: '●',
  offline: '✕',
  idle: '✓',
  reconnected: '✓',
}

const LABELS: Record<SaveState | 'reconnected', string> = {
  saving: 'Enregistrement...',
  saved: 'Enregistré il y a quelques secondes',
  unsaved: 'Modification non enregistrée',
  offline: 'Hors ligne',
  idle: 'Enregistré',
  reconnected: 'Reconnecté',
}

export function SaveIndicator({ state }: { state: SaveState }) {
  const [display, setDisplay] = useState<SaveState | 'reconnected'>(state)
  const prev = useRef<SaveState>(state)

  useEffect(() => {
    if (prev.current === 'offline' && state === 'saved') {
      setDisplay('reconnected')
      const t = setTimeout(() => setDisplay('saved'), 2500)
      prev.current = state
      return () => clearTimeout(t)
    }
    prev.current = state
    setDisplay(state)
  }, [state])

  const tone =
    display === 'offline'
      ? 'text-[#6F0C23]'
      : display === 'unsaved'
        ? 'text-[#72430B]'
        : 'text-stone'

  return (
    <span className={`hidden items-center gap-1.5 text-xs sm:inline-flex ${tone}`} role="status" aria-live="polite">
      <span aria-hidden="true" className={display === 'saving' ? 'animate-pulse-soft' : ''}>
        {ICONS[display]}
      </span>
      {LABELS[display]}
    </span>
  )
}
