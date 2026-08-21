import { useRef, useState } from 'react'
import type { RestaurantDocument } from '../../types'
import { DOCUMENT_STATUS_META } from '../../data/statuses'
import { useOnboarding } from '../../store/onboardingStore'
import { formatShortDate } from '../../lib/format'

function DocumentCard({ doc }: { doc: RestaurantDocument }) {
  const { dispatch } = useOnboarding()
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const meta = DOCUMENT_STATUS_META[doc.status]
  const canUpload = doc.status === 'a_ajouter' || doc.status === 'a_remplacer'

  function simulateUpload() {
    dispatch({ type: 'SET_DOCUMENT_STATUS', id: doc.id, status: 'recu' })
    setTimeout(() => {
      dispatch({ type: 'SET_DOCUMENT_STATUS', id: doc.id, status: 'en_verification' })
      setTimeout(() => {
        dispatch({ type: 'SET_DOCUMENT_STATUS', id: doc.id, status: 'valide' })
      }, 1600)
    }, 900)
  }

  return (
    <div
      className={`rounded-2xl border p-4 transition-colors ${dragOver ? 'border-magenta bg-[#FFF3FD]' : 'border-mist'}`}
      onDragOver={(e) => {
        if (!canUpload) return
        e.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        if (canUpload) simulateUpload()
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{doc.name}</p>
          <p className="text-xs text-stone">{doc.type}</p>
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium"
          style={{ backgroundColor: meta.bg, color: meta.color }}
        >
          {meta.label}
        </span>
      </div>

      {doc.errorMessage && (
        <p className="mt-2 rounded-xl bg-[#FBEAEA] px-3 py-2 text-xs text-[#6F0C23]">{doc.errorMessage}</p>
      )}

      <p className="mt-2 text-xs text-stone">Mis à jour le {formatShortDate(doc.updatedAt)}</p>

      {canUpload && (
        <div className="mt-3">
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            aria-label={`Ajouter le document ${doc.name}`}
            onChange={(e) => {
              if (e.target.files?.length) simulateUpload()
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full rounded-xl border border-dashed border-stone px-3 py-3 text-center text-xs text-stone hover:border-ink hover:text-ink"
          >
            Glissez un fichier ici ou cliquez pour {doc.status === 'a_remplacer' ? 'remplacer' : 'ajouter'} le document
          </button>
        </div>
      )}
      {doc.status === 'recu' && <p className="mt-3 text-xs text-stone">Envoi en cours…</p>}
      {doc.status === 'en_verification' && (
        <p className="mt-3 text-xs text-[#2D3482]">sunday vérifie votre document.</p>
      )}
    </div>
  )
}

export function DocumentUploader({ documents }: { documents: RestaurantDocument[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {documents.map((doc) => (
        <DocumentCard key={doc.id} doc={doc} />
      ))}
    </div>
  )
}
