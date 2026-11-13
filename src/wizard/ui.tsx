import type { ReactNode } from 'react'

export function WizardLogo() {
  return (
    <span className="flex items-center gap-2 text-lg">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3c3 1 5 1 6 3s-1 3 1 5-1 4-3 5-3 3-6 2-5-1-6-3 1-3-1-5 1-4 3-5 3-3 6-2Z"
          stroke="#FF17E9"
          strokeWidth="1.4"
          fill="none"
        />
      </svg>
      <span className="font-medium">
        sunday <span className="text-magenta">launch</span>
      </span>
    </span>
  )
}

export function WizardBigLogo() {
  return (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mx-auto">
      <path
        d="M12 3c3 1 5 1 6 3s-1 3 1 5-1 4-3 5-3 3-6 2-5-1-6-3 1-3-1-5 1-4 3-5 3-3 6-2Z"
        stroke="#FF17E9"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  )
}

export function Field({
  label,
  required,
  hint,
  children,
}: {
  label?: string
  required?: boolean
  hint?: string
  children: ReactNode
}) {
  return (
    <div>
      {label && (
        <label className="mb-1.5 block text-sm">
          {label} {required && <span aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {hint && <p className="mt-1.5 text-xs text-stone">{hint}</p>}
    </div>
  )
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-mist px-4 py-2.5 text-sm focus-visible:border-ink ${props.className ?? ''}`}
    />
  )
}

export function IconGrid<T extends string>({
  options,
  selected,
  multi,
  onToggle,
  columns = 3,
}: {
  options: { id: T; label: string; icon: string; caption?: string }[]
  selected: T[]
  multi: boolean
  onToggle: (id: T) => void
  columns?: 2 | 3
}) {
  return (
    <div className={`grid grid-cols-1 gap-3 ${columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
      {options.map((opt) => {
        const active = selected.includes(opt.id)
        return (
          <button
            key={opt.id}
            type="button"
            role={multi ? 'checkbox' : 'radio'}
            aria-checked={active}
            onClick={() => onToggle(opt.id)}
            className={`flex flex-col items-start gap-3 rounded-2xl border p-5 text-left transition-colors ${
              active ? 'border-magenta' : 'border-mist hover:border-ink'
            }`}
          >
            <span className="text-xl" aria-hidden="true">
              {opt.icon}
            </span>
            <span>
              <span className="block text-sm">{opt.label}</span>
              {opt.caption && <span className="block text-xs text-stone">{opt.caption}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function Stepper({
  label,
  hint,
  value,
  max,
  onChange,
}: {
  label: string
  hint?: string
  value: number
  max?: number
  onChange: (v: number) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-mist px-4 py-3">
      <div>
        <p className="text-sm">{label}</p>
        {hint && <p className="text-xs text-stone">{hint}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(0, value - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-mist hover:border-ink"
        >
          −
        </button>
        <span className="w-6 text-center text-sm">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(max ? Math.min(max, value + 1) : value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-mist hover:border-ink"
        >
          +
        </button>
      </div>
    </div>
  )
}

export function FileDrop({
  value,
  onUpload,
  label = 'Click to upload',
  hint = 'or drag and drop your file here',
  footer,
  badge,
}: {
  value?: string
  onUpload: (name: string) => void
  label?: string
  hint?: string
  footer?: string
  badge?: string
}) {
  return (
    <div>
      {badge && (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-mist px-3 py-1 text-xs uppercase tracking-wide text-stone">
          <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden="true" />
          {badge}
        </span>
      )}
      <label
        className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-stone bg-mist/40 p-6 text-center hover:border-ink"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          onUpload(e.dataTransfer.files?.[0]?.name ?? 'document.pdf')
        }}
      >
        <input
          type="file"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.[0]) onUpload(e.target.files[0].name)
          }}
        />
        {value ? (
          <span className="text-sm">✓ {value}</span>
        ) : (
          <>
            <span className="text-sm">
              <span className="font-medium">{label}</span> {hint}
            </span>
            {footer && <span className="text-xs text-stone">{footer}</span>}
          </>
        )}
      </label>
    </div>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-magenta' : 'bg-mist'}`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-paper transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  )
}

export function PillSelect<T extends string>({
  options,
  selected,
  onSelect,
}: {
  options: { id: T; label: string }[]
  selected?: T
  onSelect: (id: T) => void
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          aria-pressed={selected === opt.id}
          onClick={() => onSelect(opt.id)}
          className={`rounded-xl border px-4 py-3 text-sm ${
            selected === opt.id ? 'border-magenta bg-[#FFF3FD]' : 'border-mist hover:border-ink'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
