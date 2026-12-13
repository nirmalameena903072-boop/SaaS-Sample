import { cn } from '../lib/cn'

type LogoProps = {
  className?: string
  tone?: 'ink' | 'cream'
  withWordmark?: boolean
}

/**
 * Kinetix mark — two offset strokes forming a K over a solid tile.
 * Pure inline SVG so it renders identically everywhere.
 */
export function Logo({ className, tone = 'ink', withWordmark = true }: LogoProps) {
  const isInk = tone === 'ink'
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'relative grid h-8 w-8 shrink-0 place-items-center rounded-[9px]',
          isInk ? 'bg-ink' : 'bg-cream',
        )}
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M6.4 4.2v15.6"
            stroke={isInk ? '#FAF8F5' : '#111111'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M18 4.2 8.9 13.1 18 19.8"
            stroke={isInk ? '#FAF8F5' : '#111111'}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="4.2" r="1.55" fill="#D97706" />
        </svg>
      </span>
      {withWordmark && (
        <span
          className={cn(
            'text-[17px] font-bold tracking-[-0.04em]',
            isInk ? 'text-ink' : 'text-cream',
          )}
        >
          Kinetix
        </span>
      )}
    </span>
  )
}
