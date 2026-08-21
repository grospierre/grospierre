export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const textSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-lg'
  return (
    <span className={`flex items-center gap-1.5 font-medium ${textSize}`}>
      <span className="h-2 w-2 rounded-full bg-magenta" aria-hidden="true" />
      sunday
    </span>
  )
}
