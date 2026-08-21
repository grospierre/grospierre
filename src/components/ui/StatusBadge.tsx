import type { Status } from '../../types'
import { STATUS_META } from '../../data/statuses'

const DOT_LABEL: Record<Status, string> = {
  a_commencer: '○',
  en_cours: '◐',
  attente_client: '●',
  en_verification: '◐',
  attente_sunday: '◐',
  attente_pos: '◐',
  attente_tpe: '◐',
  bloque: '✕',
  termine: '✓',
  pret_a_lancer: '✓',
  live: '✓',
}

export function StatusBadge({ status, compact = false }: { status: Status; compact?: boolean }) {
  const meta = STATUS_META[status]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
      style={{ backgroundColor: meta.bg, color: meta.color }}
      title={meta.description}
      aria-label={compact ? meta.label : undefined}
    >
      <span aria-hidden="true">{DOT_LABEL[status]}</span>
      {!compact && meta.label}
    </span>
  )
}
