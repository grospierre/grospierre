import type { Account } from '../../types'
import { StatusBadge } from '../ui/StatusBadge'
import { ProgressBar } from '../ui/ProgressBar'
import { formatDate, timeAgo } from '../../lib/format'

const STEP_LABEL: Record<Account['stage'], string> = {
  admin: 'Admin',
  form: 'Form',
  tpe: 'TPE',
  configuration: 'Configuration',
}

const RISK_META: Record<Account['risk'], { label: string; color: string; bg: string }> = {
  faible: { label: 'Risque faible', color: '#2E5158', bg: '#8DD8A5' },
  moyen: { label: 'Risque moyen', color: '#5A5D38', bg: '#F3DF76' },
  eleve: { label: 'Risque élevé', color: '#6F0C23', bg: '#E77171' },
}

export function OpsTable({ accounts, onSelect }: { accounts: Account[]; onSelect: (id: string) => void }) {
  if (accounts.length === 0) {
    return (
      <div className="rounded-2xl border border-mist p-10 text-center text-sm text-stone">
        Aucun compte ne correspond à ce filtre.
      </div>
    )
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-mist md:block">
        <table className="w-full min-w-[960px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-mist text-xs text-stone">
              <th className="px-4 py-3 font-medium">Restaurant</th>
              <th className="px-4 py-3 font-medium">Tier</th>
              <th className="px-4 py-3 font-medium">Produits</th>
              <th className="px-4 py-3 font-medium">Étape</th>
              <th className="px-4 py-3 font-medium">Statut</th>
              <th className="px-4 py-3 font-medium">Date cible</th>
              <th className="px-4 py-3 font-medium">Progression</th>
              <th className="px-4 py-3 font-medium">Blocage</th>
              <th className="px-4 py-3 font-medium">Dernière activité</th>
              <th className="px-4 py-3 font-medium">Relances</th>
              <th className="px-4 py-3 font-medium">Risque</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr
                key={acc.id}
                onClick={() => onSelect(acc.id)}
                tabIndex={0}
                role="button"
                aria-label={`Voir le compte ${acc.restaurant.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSelect(acc.id)
                }}
                className="cursor-pointer border-b border-mist last:border-0 hover:bg-mist/40 focus-visible:bg-mist/40"
              >
                <td className="px-4 py-3 font-medium">{acc.restaurant.name}</td>
                <td className="px-4 py-3">{acc.restaurant.tier}</td>
                <td className="px-4 py-3 text-stone">{acc.restaurant.products.join(', ')}</td>
                <td className="px-4 py-3">{STEP_LABEL[acc.stage]}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={acc.status} compact />
                </td>
                <td className="px-4 py-3 text-stone">{formatDate(acc.restaurant.targetLaunchDate)}</td>
                <td className="px-4 py-3">
                  <div className="w-28">
                    <ProgressBar value={acc.restaurant.progress} label={`Progression ${acc.restaurant.name}`} />
                  </div>
                </td>
                <td className="px-4 py-3 text-stone">{acc.blocker ?? '—'}</td>
                <td className="px-4 py-3 text-stone">{timeAgo(acc.lastActivityAt)}</td>
                <td className="px-4 py-3">{acc.reminderCount}</td>
                <td className="px-4 py-3">
                  <span
                    className="rounded-full px-2.5 py-1 text-xs font-medium"
                    style={{ backgroundColor: RISK_META[acc.risk].bg, color: RISK_META[acc.risk].color }}
                  >
                    {RISK_META[acc.risk].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {accounts.map((acc) => (
          <button
            key={acc.id}
            type="button"
            onClick={() => onSelect(acc.id)}
            className="block w-full rounded-2xl border border-mist p-4 text-left"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium">{acc.restaurant.name}</p>
                <p className="text-xs text-stone">
                  {acc.restaurant.tier} · {STEP_LABEL[acc.stage]}
                </p>
              </div>
              <StatusBadge status={acc.status} compact />
            </div>
            <div className="mt-3">
              <ProgressBar value={acc.restaurant.progress} label={`Progression ${acc.restaurant.name}`} />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-stone">
              <span>{formatDate(acc.restaurant.targetLaunchDate)}</span>
              <span>{acc.blocker ?? 'Aucun blocage'}</span>
            </div>
          </button>
        ))}
      </div>
    </>
  )
}
