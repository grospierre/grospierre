import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useOnboarding } from '../../store/onboardingStore'
import { StatusBadge } from '../ui/StatusBadge'
import type { Status } from '../../types'

interface Zone {
  id: string
  label: string
  icon: string
  top: number
  left: number
  status: Status
  known: string[]
  missing: string[]
  cta: string
  href: string
}

function useZones(): Zone[] {
  const { state } = useOnboarding()

  return useMemo(() => {
    const selected = new Set(state.selectedModules)
    const posConnected = state.pos.connection.status === 'confirmee'
    const documentsBlocked = state.documents.some((d) => d.status === 'a_remplacer' || d.status === 'bloque')

    const zones: (Zone | null)[] = [
      {
        id: 'salle',
        label: 'Salle',
        icon: '🍽️',
        top: 46,
        left: 62,
        status: documentsBlocked ? 'attente_client' : 'en_cours',
        known: ['1 salle principale', "Capacité estimée : 40 couverts"],
        missing: documentsBlocked ? ["Compléter vos documents d'identité"] : ['Ajouter des photos de la salle'],
        cta: documentsBlocked ? 'Compléter mes documents' : 'Ajouter des photos',
        href: documentsBlocked ? '/onboarding/admin' : '/onboarding/brand',
      },
      selected.has('terrasse')
        ? {
            id: 'terrasse',
            label: 'Terrasse',
            icon: '☀️',
            top: 12,
            left: 62,
            status: 'a_commencer',
            known: ['Terrasse activée dans votre configuration'],
            missing: ["Indiquer le nombre de places en terrasse"],
            cta: 'Configurer la terrasse',
            href: '/onboarding/configure',
          }
        : null,
      selected.has('comptoir')
        ? {
            id: 'comptoir',
            label: 'Comptoir',
            icon: '🧾',
            top: 46,
            left: 16,
            status: 'a_commencer',
            known: ['Comptoir activé dans votre configuration'],
            missing: ['Indiquer le mode de service au comptoir'],
            cta: 'Configurer le comptoir',
            href: '/onboarding/configure',
          }
        : null,
      selected.has('reservations')
        ? {
            id: 'reservations',
            label: 'Réservations',
            icon: '📅',
            top: 78,
            left: 62,
            status: 'a_commencer',
            known: ['Réservations activées'],
            missing: ['Définir vos horaires de réservation'],
            cta: 'Configurer les réservations',
            href: '/onboarding/configure',
          }
        : null,
      selected.has('pos')
        ? {
            id: 'pos',
            label: 'POS',
            icon: '🖥️',
            top: 20,
            left: 16,
            status: posConnected ? 'termine' : 'a_commencer',
            known: [`Caisse : ${state.pos.connection.provider}`],
            missing: posConnected ? [] : ['Connecter votre caisse à sunday'],
            cta: posConnected ? 'Voir la connexion' : 'Connecter mon POS',
            href: '/onboarding/pos',
          }
        : null,
      selected.has('tpe')
        ? {
            id: 'tpe',
            label: 'TPE',
            icon: '💳',
            top: 78,
            left: 16,
            status: state.tpeTestDone ? 'termine' : 'attente_sunday',
            known: [`${state.tpeDevices.length} terminal(aux) commandé(s)`],
            missing: state.tpeTestDone ? [] : ['Configurer votre terminal'],
            cta: state.tpeTestDone ? 'Voir mes terminaux' : 'Configurer mon terminal',
            href: '/onboarding/tpe',
          }
        : null,
      selected.has('tips')
        ? {
            id: 'tips',
            label: 'Tips',
            icon: '💛',
            top: 62,
            left: 84,
            status: state.tips.activated ? 'termine' : 'a_commencer',
            known: state.tips.activated ? ['Pourboires activés'] : [],
            missing: state.tips.activated ? [] : ['Activer les pourboires à table'],
            cta: state.tips.activated ? 'Voir la configuration' : 'Configurer les pourboires',
            href: '/onboarding/tips',
          }
        : null,
      {
        id: 'menu',
        label: 'Menu',
        icon: '📖',
        top: 30,
        left: 84,
        status: state.menuImported ? 'en_verification' : 'attente_client',
        known: state.menuImported ? [`${state.menu.length} catégories importées`] : [],
        missing: state.menuImported ? ['Vérifier les prix'] : ['Importer votre menu'],
        cta: state.menuImported ? 'Vérifier le menu' : 'Importer mon menu',
        href: '/onboarding/menu',
      },
      {
        id: 'equipe',
        label: 'Équipe',
        icon: '🧑‍🍳',
        top: 8,
        left: 16,
        status: 'a_commencer',
        known: [],
        missing: ['Ajouter les membres de votre équipe'],
        cta: 'Ajouter mon équipe',
        href: '/onboarding/tips',
      },
    ]
    return zones.filter((z): z is Zone => z !== null)
  }, [state])
}

export function RestaurantScene() {
  const zones = useZones()
  const [activeId, setActiveId] = useState<string>(zones[0]?.id ?? '')
  const active = zones.find((z) => z.id === activeId) ?? zones[0]

  return (
    <div className="overflow-hidden rounded-2xl border border-mist">
      <div className="relative aspect-[16/10] w-full bg-mist/40 sm:aspect-[16/9]">
        <svg
          viewBox="0 0 400 250"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="20" y="15" width="360" height="220" rx="10" fill="#FFFFFF" stroke="#B7B5BB" strokeWidth="1" />
          <rect x="20" y="15" width="360" height="42" rx="10" fill="#F5F5F6" stroke="#B7B5BB" strokeWidth="1" strokeDasharray="4 3" />
          <line x1="20" y1="57" x2="380" y2="57" stroke="#B7B5BB" strokeWidth="1" strokeDasharray="4 3" />
          <rect x="20" y="90" width="70" height="145" fill="#F5F5F6" stroke="#B7B5BB" strokeWidth="1" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={40 + i * 15} cy={100} r="3" fill="#B7B5BB" />
          ))}
          {[
            [150, 90],
            [220, 90],
            [290, 90],
            [150, 160],
            [220, 160],
            [290, 160],
          ].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="24" height="24" rx="4" fill="none" stroke="#B7B5BB" strokeWidth="1.5" />
          ))}
          <rect x="180" y="222" width="40" height="6" rx="3" fill="#B7B5BB" />
        </svg>

        {zones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => setActiveId(zone.id)}
            aria-pressed={activeId === zone.id}
            className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border bg-paper px-2.5 py-1.5 text-xs font-medium shadow-none transition-colors sm:text-sm ${
              activeId === zone.id ? 'border-magenta ring-1 ring-magenta' : 'border-mist hover:border-ink'
            }`}
            style={{ top: `${zone.top}%`, left: `${zone.left}%` }}
          >
            <span aria-hidden="true">{zone.icon}</span>
            <span>{zone.label}</span>
          </button>
        ))}
      </div>

      {active && (
        <div className="animate-fade-in border-t border-mist p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-medium">{active.label}</h3>
            <StatusBadge status={active.status} />
          </div>
          {active.known.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-stone">
              {active.known.map((k) => (
                <li key={k}>✓ {k}</li>
              ))}
            </ul>
          )}
          {active.missing.length > 0 && (
            <div className="mt-3 rounded-xl bg-mist/60 p-3 text-sm">
              <p className="font-medium">{active.missing.length} action{active.missing.length > 1 ? 's' : ''} restante{active.missing.length > 1 ? 's' : ''}</p>
              <ul className="mt-1 space-y-1 text-stone">
                {active.missing.map((m) => (
                  <li key={m}>· {m}</li>
                ))}
              </ul>
            </div>
          )}
          <Link
            to={active.href}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:bg-black/80"
          >
            {active.cta}
          </Link>
        </div>
      )}
    </div>
  )
}
