import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useOnboarding } from '../../store/onboardingStore'
import { timeAgo } from '../../lib/format'

const PRIORITY_LABEL: Record<string, string> = {
  haute: 'Prioritaire',
  normale: 'À suivre',
  basse: 'Information',
}

export function NotificationCenter() {
  const { state, dispatch, unreadCount } = useOnboarding()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} non lues` : ''}`}
        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-mist text-sm hover:bg-mist"
      >
        <span aria-hidden="true">🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-magenta text-[10px] font-medium text-ink">
            {unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Centre de notifications"
          className="absolute right-0 z-30 mt-2 w-[calc(100vw-2rem)] max-w-sm animate-fade-in rounded-2xl border border-mist bg-paper p-2 sm:w-96"
        >
          <div className="flex items-center justify-between px-3 py-2">
            <h3 className="text-sm font-medium">Notifications</h3>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => dispatch({ type: 'MARK_ALL_NOTIFICATIONS_READ' })}
                className="text-xs text-stone underline hover:text-ink"
              >
                Tout marquer comme lu
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {state.notifications.length === 0 && (
              <p className="px-3 py-6 text-center text-sm text-stone">Aucune notification pour le moment.</p>
            )}
            {state.notifications
              .slice()
              .sort((a, b) => (a.date < b.date ? 1 : -1))
              .map((n) => (
                <div
                  key={n.id}
                  className={`rounded-xl px-3 py-2.5 ${n.read ? '' : 'bg-mist/60'}`}
                >
                  <div className="flex items-start gap-2">
                    {!n.read && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-magenta" aria-hidden="true" />}
                    <div className={`flex-1 ${n.read ? 'pl-3.5' : ''}`}>
                      <p className="text-sm leading-snug">{n.message}</p>
                      {n.detail && <p className="mt-0.5 text-xs leading-snug text-stone">{n.detail}</p>}
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-stone">
                        <span>{PRIORITY_LABEL[n.priority]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{timeAgo(n.date)}</span>
                      </div>
                      {n.cta && n.href && (
                        <Link
                          to={n.href}
                          onClick={() => {
                            dispatch({ type: 'MARK_NOTIFICATION_READ', id: n.id })
                            setOpen(false)
                          }}
                          className="mt-1.5 inline-block text-xs font-medium underline hover:no-underline"
                        >
                          {n.cta}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
