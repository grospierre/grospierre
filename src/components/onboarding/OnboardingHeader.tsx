import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../store/onboardingStore'
import { MY_RESTAURANT } from '../../data/restaurant'
import { SaveIndicator } from '../ui/SaveIndicator'
import { NotificationCenter } from './NotificationCenter'
import { Logo } from '../ui/Logo'

export function OnboardingHeader() {
  const { saveState } = useOnboarding()
  const [menuOpen, setMenuOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-20 border-b border-mist bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/onboarding" className="flex items-center gap-2 shrink-0" aria-label="Accueil sunday launch">
          <Logo />
          <span className="hidden text-sm text-stone sm:inline">launch</span>
        </Link>

        <div className="hidden min-w-0 flex-1 items-center justify-center gap-2 truncate text-sm text-stone md:flex">
          <span aria-hidden="true">·</span>
          <span className="truncate font-medium text-ink">{MY_RESTAURANT.name}</span>
          <span aria-hidden="true">·</span>
          <span>{MY_RESTAURANT.city}</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <SaveIndicator state={saveState} />
          <button
            type="button"
            className="hidden h-9 items-center rounded-full border border-mist px-3 text-xs font-medium hover:bg-mist sm:inline-flex"
            onClick={() => alert("Un onboarding specialist vous répond sous quelques minutes. (Simulation)")}
          >
            Besoin d'aide ?
          </button>
          <NotificationCenter />
          <div className="relative" ref={ref}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Menu du compte"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-medium text-paper"
            >
              CB
            </button>
            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 z-30 mt-2 w-56 animate-fade-in rounded-2xl border border-mist bg-paper p-1.5"
              >
                <div className="px-3 py-2 text-xs text-stone">Camille Bertrand</div>
                <button
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false)
                    navigate('/onboarding')
                  }}
                  className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-mist"
                >
                  Enregistrer et quitter
                </button>
                <Link
                  role="menuitem"
                  to="/ops"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full rounded-xl px-3 py-2 text-left text-sm text-stone hover:bg-mist"
                >
                  Vue interne (démo)
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
