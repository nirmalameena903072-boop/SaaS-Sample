import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  body?: ReactNode
  align?: 'left' | 'center'
  tone?: 'ink' | 'cream'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
  tone = 'ink',
  className,
}: SectionHeadingProps) {
  const isCream = tone === 'cream'
  return (
    <Reveal
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <p
        className={cn(
          'flex items-center gap-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em]',
          align === 'center' && 'justify-center',
          isCream ? 'text-cream/55' : 'text-ink-muted',
        )}
      >
        <span
          className={cn('h-1 w-1 rounded-full', isCream ? 'bg-amber-brand' : 'bg-amber-brand')}
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-4 text-[clamp(1.75rem,4.2vw,2.85rem)] font-semibold leading-[1.08] tracking-tightest',
          isCream ? 'text-cream' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            'mt-4 max-w-xl text-[15px] leading-relaxed',
            align === 'center' && 'mx-auto',
            isCream ? 'text-cream/65' : 'text-ink-muted',
          )}
        >
          {body}
        </p>
      )}
    </Reveal>
  )
}
