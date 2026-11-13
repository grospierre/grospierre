import { useState } from 'react'

export function AIBubble() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="sunday assistant"
          className="mb-3 w-80 animate-fade-in rounded-2xl border border-mist bg-paper p-4 shadow-none"
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm">sunday assistant</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-mist"
            >
              ✕
            </button>
          </div>
          <div className="rounded-xl bg-mist/60 p-3 text-sm">
            Hi, I'm here to help with your setup. Ask me anything about this step. (Demo — not a real AI yet.)
          </div>
          <input
            type="text"
            placeholder="Type your question..."
            aria-label="Ask the assistant"
            className="mt-3 w-full rounded-xl border border-mist px-3 py-2 text-sm focus-visible:border-ink"
          />
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-xl text-paper hover:bg-black/80"
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  )
}
