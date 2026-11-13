export function FloorPlan({ spaces, indoorTables }: { spaces: string[]; indoorTables: number }) {
  const hasBar = spaces.includes('bar')
  const hasTerrace = spaces.includes('terrace')

  return (
    <div className="rounded-2xl border border-mist p-4">
      <div className="flex gap-3">
        <div className="flex-1 rounded-xl border border-ink p-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-ink p-3 text-center text-[10px] uppercase tracking-wide text-stone">
              Kitchen
            </div>
            {hasBar && (
              <div className="rounded-lg border border-ink p-3 text-center text-[10px] uppercase tracking-wide text-stone">
                Bar
              </div>
            )}
          </div>
          <div className="relative mt-2 min-h-40 rounded-lg border border-ink p-3">
            <span className="absolute left-3 top-2 text-[10px] uppercase tracking-wide text-stone">
              Dining room
            </span>
            <div className="mt-5 flex flex-wrap gap-2">
              {Array.from({ length: indoorTables }).map((_, i) => (
                <span key={i} className="h-5 w-5 rounded border border-stone" aria-hidden="true" />
              ))}
            </div>
          </div>
          <p className="mt-2 text-center text-[10px] uppercase tracking-wide text-stone">Entrance</p>
        </div>
        {hasTerrace && (
          <div
            className="flex w-28 items-center justify-center rounded-xl border border-ink text-[10px] uppercase tracking-wide text-stone"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, #F5F5F6, #F5F5F6 6px, transparent 6px, transparent 12px)',
            }}
          >
            Terrace
          </div>
        )}
      </div>
    </div>
  )
}
