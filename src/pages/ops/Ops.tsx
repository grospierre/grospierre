import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ACCOUNTS as SEED_ACCOUNTS } from '../../data/accounts'
import type { Account, Tier } from '../../types'
import { OpsTable } from '../../components/ops/OpsTable'
import { AccountDetailPanel } from '../../components/ops/AccountDetailPanel'
import { Logo } from '../../components/ui/Logo'
import { daysUntil } from '../../lib/format'

type NavSection = 'overview' | 'accounts' | 'blocked' | 'documents' | 'tpe' | 'pos' | 'reminders' | 'ready'

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'overview', label: "Vue d'ensemble" },
  { id: 'accounts', label: 'Comptes' },
  { id: 'blocked', label: 'Blocages' },
  { id: 'documents', label: 'Documents' },
  { id: 'tpe', label: 'TPE' },
  { id: 'pos', label: 'POS' },
  { id: 'reminders', label: 'Relances' },
  { id: 'ready', label: 'Prêts à lancer' },
]

type QuickFilter = 'tous' | Tier | 'admin' | 'form' | 'tpe' | 'configuration' | 'bloques' | 'golive' | 'prets' | 'live'

const QUICK_FILTERS: { id: QuickFilter; label: string }[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'T1', label: 'T1' },
  { id: 'T2', label: 'T2' },
  { id: 'T3', label: 'T3' },
  { id: 'admin', label: 'Admin' },
  { id: 'form', label: 'Form' },
  { id: 'tpe', label: 'TPE' },
  { id: 'configuration', label: 'Configuration' },
  { id: 'bloques', label: 'Bloqués' },
  { id: 'golive', label: 'Go-live proche' },
  { id: 'prets', label: 'Prêts à lancer' },
  { id: 'live', label: 'Live' },
]

export default function Ops() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [accounts, setAccounts] = useState<Account[]>(SEED_ACCOUNTS)
  const [section, setSection] = useState<NavSection>('overview')
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('tous')

  const selected = accounts.find((a) => a.id === id) ?? null

  const kpis = useMemo(() => {
    const enCours = accounts.filter((a) => ['en_cours', 'attente_client', 'en_verification'].includes(a.status)).length
    const bloques = accounts.filter((a) => a.status === 'bloque').length
    const attenteClient = accounts.filter((a) => a.status === 'attente_client').length
    const attenteSunday = accounts.filter((a) => a.status === 'attente_sunday' || a.status === 'en_verification').length
    const attentePos = accounts.filter((a) => a.status === 'attente_pos').length
    const attenteTpe = accounts.filter((a) => a.status === 'attente_tpe').length
    const goLiveSemaine = accounts.filter((a) => {
      const d = daysUntil(a.restaurant.targetLaunchDate)
      return d >= 0 && d <= 7
    }).length
    const documentsAVerifier = accounts.reduce(
      (sum, a) => sum + a.documents.filter((d) => d.status === 'en_verification').length,
      0,
    )
    const prets = accounts.filter((a) => a.status === 'pret_a_lancer').length
    const relances = accounts.reduce((sum, a) => sum + a.reminderCount, 0)
    return { enCours, bloques, attenteClient, attenteSunday, attentePos, attenteTpe, goLiveSemaine, documentsAVerifier, prets, relances }
  }, [accounts])

  const filtered = useMemo(() => {
    let list = accounts
    switch (section) {
      case 'blocked':
        list = list.filter((a) => a.status === 'bloque')
        break
      case 'documents':
        list = list.filter((a) => a.documents.some((d) => d.status === 'en_verification' || d.status === 'a_remplacer' || d.status === 'bloque'))
        break
      case 'tpe':
        list = list.filter((a) => a.stage === 'tpe')
        break
      case 'pos':
        list = list.filter((a) => a.status === 'attente_pos')
        break
      case 'reminders':
        list = list.filter((a) => a.reminderCount > 0)
        break
      case 'ready':
        list = list.filter((a) => a.status === 'pret_a_lancer')
        break
      default:
        break
    }
    switch (quickFilter) {
      case 'T1':
      case 'T2':
      case 'T3':
        list = list.filter((a) => a.restaurant.tier === quickFilter)
        break
      case 'admin':
      case 'form':
      case 'tpe':
      case 'configuration':
        list = list.filter((a) => a.stage === quickFilter)
        break
      case 'bloques':
        list = list.filter((a) => a.status === 'bloque')
        break
      case 'golive': {
        list = list.filter((a) => {
          const d = daysUntil(a.restaurant.targetLaunchDate)
          return d >= 0 && d <= 14
        })
        break
      }
      case 'prets':
        list = list.filter((a) => a.status === 'pret_a_lancer')
        break
      case 'live':
        list = list.filter((a) => a.status === 'live')
        break
      default:
        break
    }
    return list
  }, [accounts, section, quickFilter])

  function addNote(accountId: string, note: string) {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === accountId
          ? {
              ...a,
              internalNotes: [
                { id: `note_${Date.now()}`, date: new Date().toISOString(), label: note, author: 'sunday' },
                ...a.internalNotes,
              ],
            }
          : a,
      ),
    )
  }

  function markStatus(accountId: string, status: Account['status'], note: string) {
    setAccounts((prev) => prev.map((a) => (a.id === accountId ? { ...a, status } : a)))
    addNote(accountId, note)
  }

  return (
    <div className="min-h-dvh bg-paper">
      <header className="sticky top-0 z-20 border-b border-mist bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="rounded-full bg-mist px-2.5 py-1 text-xs text-stone">Vue interne · démo</span>
          </div>
          <Link to="/onboarding" className="text-sm text-stone underline hover:text-ink">
            Voir la vue restaurateur
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="text-2xl font-medium">Onboarding — Comptes T3 France</h1>
        <p className="mt-1 text-sm text-stone">Suivez l'avancement de tous les comptes en cours de mise en service.</p>

        <nav aria-label="Sections" className="mt-6 flex gap-1 overflow-x-auto pb-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              aria-current={section === item.id ? 'page' : undefined}
              className={`shrink-0 rounded-full px-3.5 py-2 text-sm font-medium ${
                section === item.id ? 'bg-ink text-paper' : 'text-stone hover:bg-mist'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <KPI label="En cours" value={kpis.enCours} />
          <KPI label="Bloqués" value={kpis.bloques} tone="alert" />
          <KPI label="Attente client" value={kpis.attenteClient} />
          <KPI label="Attente sunday" value={kpis.attenteSunday} />
          <KPI label="Attente POS" value={kpis.attentePos} />
          <KPI label="Attente TPE" value={kpis.attenteTpe} />
          <KPI label="Go-live sous 7 jours" value={kpis.goLiveSemaine} tone="highlight" />
          <KPI label="Documents à vérifier" value={kpis.documentsAVerifier} />
          <KPI label="Prêts à lancer" value={kpis.prets} tone="highlight" />
          <KPI label="Relances envoyées" value={kpis.relances} />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {QUICK_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setQuickFilter(f.id)}
              aria-pressed={quickFilter === f.id}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                quickFilter === f.id ? 'border-ink bg-ink text-paper' : 'border-mist text-stone hover:border-ink hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <OpsTable accounts={filtered} onSelect={(accId) => navigate(`/ops/accounts/${accId}`)} />
        </div>
      </div>

      {selected && (
        <AccountDetailPanel
          account={selected}
          onClose={() => navigate('/ops')}
          onAddNote={(note) => addNote(selected.id, note)}
          onMarkStatus={(status, note) => markStatus(selected.id, status, note)}
        />
      )}
    </div>
  )
}

function KPI({ label, value, tone }: { label: string; value: number; tone?: 'alert' | 'highlight' }) {
  const toneClass = tone === 'alert' ? 'text-[#6F0C23]' : tone === 'highlight' ? 'text-magenta' : 'text-ink'
  return (
    <div className="rounded-2xl border border-mist p-4">
      <p className="text-xs text-stone">{label}</p>
      <p className={`mt-1 text-2xl font-medium ${toneClass}`}>{value}</p>
    </div>
  )
}
