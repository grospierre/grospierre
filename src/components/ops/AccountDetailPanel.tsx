import { useState, type ReactNode } from 'react'
import type { Account } from '../../types'
import { StatusBadge } from '../ui/StatusBadge'
import { DOCUMENT_STATUS_META } from '../../data/statuses'
import { formatDate, timeAgo } from '../../lib/format'
import { Button, MagentaButton } from '../ui/Button'

const STEP_LABEL: Record<Account['stage'], string> = {
  admin: 'Admin',
  form: 'Form',
  tpe: 'TPE',
  configuration: 'Configuration',
}

export function AccountDetailPanel({
  account,
  onClose,
  onAddNote,
  onMarkStatus,
}: {
  account: Account
  onClose: () => void
  onAddNote: (note: string) => void
  onMarkStatus: (status: Account['status'], label: string) => void
}) {
  const [comment, setComment] = useState('')

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/20" role="dialog" aria-modal="true" aria-label={`Détail du compte ${account.restaurant.name}`}>
      <div className="h-full w-full max-w-lg animate-fade-in overflow-y-auto bg-paper p-6 shadow-none">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-stone">
              {account.restaurant.tier} · {STEP_LABEL[account.stage]}
            </p>
            <h2 className="text-xl font-medium">{account.restaurant.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le détail du compte"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-mist hover:bg-mist"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StatusBadge status={account.status} />
          {account.blocker && (
            <span className="rounded-full bg-[#FBEAEA] px-3 py-1 text-xs text-[#6F0C23]">{account.blocker}</span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <Info label="Produits" value={account.restaurant.products.join(', ')} />
          <Info label="Signature" value={formatDate(account.signedAt)} />
          <Info label="Date cible" value={formatDate(account.restaurant.targetLaunchDate)} />
          <Info label="Progression" value={`${account.restaurant.progress}%`} />
          <Info label="POS" value={`${account.posConnection.provider} · ${account.posConnection.status === 'confirmee' ? 'connecté' : 'en attente'}`} />
          <Info label="Checkout" value={account.checkoutStatus.replace('_', ' ')} />
          <Info label="Tips" value={account.tipsStatus.replace('_', ' ')} />
          <Info label="Relances" value={`${account.reminderCount}`} />
        </div>

        <Section title="Documents">
          <div className="space-y-2">
            {account.documents.map((doc) => {
              const meta = DOCUMENT_STATUS_META[doc.status]
              return (
                <div key={doc.id} className="flex items-center justify-between rounded-xl border border-mist px-3 py-2 text-sm">
                  <span>{doc.name}</span>
                  <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ backgroundColor: meta.bg, color: meta.color }}>
                    {meta.label}
                  </span>
                </div>
              )
            })}
          </div>
        </Section>

        <Section title="À faire par le client">
          <ul className="list-inside list-disc space-y-1 text-sm text-stone">
            {account.documents.filter((d) => d.status === 'a_ajouter' || d.status === 'a_remplacer').map((d) => (
              <li key={d.id}>{d.name}</li>
            ))}
            {account.posConnection.status !== 'confirmee' && <li>Connecter {account.posConnection.provider}</li>}
            {account.documents.every((d) => d.status !== 'a_ajouter' && d.status !== 'a_remplacer') && account.posConnection.status === 'confirmee' && (
              <li>Rien en attente côté client</li>
            )}
          </ul>
        </Section>

        <Section title="À faire par sunday">
          <ul className="list-inside list-disc space-y-1 text-sm text-stone">
            {account.documents.filter((d) => d.status === 'en_verification').map((d) => (
              <li key={d.id}>Vérifier {d.name}</li>
            ))}
            {account.tpeDevices.filter((d) => d.status !== 'pret').map((d) => (
              <li key={d.id}>Faire avancer {d.name}</li>
            ))}
          </ul>
        </Section>

        <Section title="En attente d'un partenaire">
          <ul className="list-inside list-disc space-y-1 text-sm text-stone">
            {account.posConnection.status === 'en_attente' && <li>Confirmation de {account.posConnection.provider}</li>}
            {account.posConnection.status !== 'en_attente' && <li>Aucune attente partenaire</li>}
          </ul>
        </Section>

        <Section title="Historique">
          <ul className="space-y-2 text-sm">
            {account.internalNotes.map((n) => (
              <li key={n.id} className="rounded-xl bg-mist/50 px-3 py-2">
                <p>{n.label}</p>
                <p className="text-xs text-stone">{timeAgo(n.date)} · {n.author}</p>
              </li>
            ))}
            {account.internalNotes.length === 0 && <li className="text-stone">Aucun historique pour le moment.</li>}
          </ul>
        </Section>

        <Section title="Commentaires internes">
          <div className="flex gap-2">
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Ajouter une note interne"
              aria-label="Ajouter une note interne"
              className="flex-1 rounded-xl border border-mist px-3 py-2 text-sm focus-visible:border-ink"
            />
            <button
              type="button"
              onClick={() => {
                if (!comment.trim()) return
                onAddNote(comment.trim())
                setComment('')
              }}
              className="rounded-full border border-mist px-4 py-2 text-sm hover:border-ink"
            >
              Ajouter
            </button>
          </div>
        </Section>

        <Section title="Prochaine action">
          <p className="text-sm">{account.blocker ?? "Suivre l'avancement normal du dossier."}</p>
        </Section>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button onClick={() => alert(`Message envoyé à ${account.restaurant.contactName}. (Simulation)`)}>
            Contacter le restaurant
          </Button>
          <Button onClick={() => onAddNote('Document demandé au restaurant')}>Demander un document</Button>
          <Button onClick={() => onAddNote('Vérification manuelle effectuée')}>Marquer comme vérifié</Button>
          <Button onClick={() => onAddNote('Dossier escaladé à un manager')}>Escalader</Button>
          <Button onClick={() => onMarkStatus('bloque', 'Compte marqué comme bloqué')}>Marquer comme bloqué</Button>
          <MagentaButton onClick={() => onMarkStatus('pret_a_lancer', 'Compte marqué comme prêt à lancer')}>
            Marquer comme prêt
          </MagentaButton>
        </div>
      </div>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-stone">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <h3 className="mb-2 text-sm font-medium">{title}</h3>
      {children}
    </div>
  )
}
