import { Reveal } from './ui/Reveal'

/**
 * Typographic wordmarks rather than scraped logo files — they stay crisp,
 * inherit the monochrome treatment, and never 404.
 */
function LinearMark() {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 22 22" className="h-[18px] w-[18px]" aria-hidden="true">
        <path d="M2 20 20 2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M2 11.5 11.5 2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M10.5 20 20 10.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
      <span className="text-[19px] font-semibold tracking-[-0.04em]">Linear</span>
    </span>
  )
}

function StripeMark() {
  return (
    <span className="text-[21px] font-extrabold tracking-[-0.055em] lowercase">stripe</span>
  )
}

function VercelMark() {
  return (
    <span className="flex items-center gap-[7px]">
      <svg viewBox="0 0 22 20" className="h-[17px] w-[19px]" aria-hidden="true">
        <path d="M11 1.5 21 18.5H1L11 1.5Z" fill="currentColor" />
      </svg>
      <span className="text-[19px] font-semibold tracking-[-0.045em]">Vercel</span>
    </span>
  )
}

function NotionMark() {
  return (
    <span className="flex items-center gap-2">
      <span className="grid h-[19px] w-[19px] place-items-center rounded-[4px] border-[1.6px] border-current">
        <span className="text-[12px] font-black leading-none tracking-[-0.06em]">N</span>
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.035em]">Notion</span>
    </span>
  )
}

function FigmaMark() {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 16 24" className="h-[19px] w-[13px]" aria-hidden="true">
        <path
          d="M4 0h4v8H4a4 4 0 0 1 0-8Zm4 0h4a4 4 0 0 1 0 8H8V0Zm0 8h4a4 4 0 0 1 0 8H8V8Zm-4 0h4v8H4a4 4 0 0 1 0-8Zm0 8h4v4a4 4 0 1 1-4-4Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
      <span className="text-[19px] font-semibold tracking-[-0.035em]">Figma</span>
    </span>
  )
}

const LOGOS = [
  { name: 'Linear', mark: LinearMark },
  { name: 'Stripe', mark: StripeMark },
  { name: 'Vercel', mark: VercelMark },
  { name: 'Notion', mark: NotionMark },
  { name: 'Figma', mark: FigmaMark },
]

export function LogoStrip() {
  return (
    <section aria-label="Customers" className="relative border-y border-line/70 bg-cream-50/60">
      <div className="shell py-11 sm:py-14">
        <Reveal>
          <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-ink-muted/75">
            Trusted by 4,000+ finance teams
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 text-ink-muted/55 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-8">
            {LOGOS.map(({ name, mark: Mark }, index) => (
              <li
                key={name}
                aria-label={name}
                className={
                  index === LOGOS.length - 1
                    ? 'col-span-2 flex justify-center sm:col-auto sm:justify-start'
                    : 'flex justify-center sm:justify-start'
                }
              >
                <span className="grayscale transition-[color,opacity] duration-300 hover:text-ink hover:opacity-100">
                  <Mark />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-line/60 pt-6">
            {[
              ['4,000+', 'teams'],
              ['$2.4B+', 'processed'],
              ['99.98%', 'uptime'],
              ['3.2 days', 'median close'],
            ].map(([value, label]) => (
              <p key={label} className="flex items-baseline gap-1.5">
                <span className="font-mono text-[12px] font-semibold tracking-[-0.02em] text-ink">
                  {value}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted/65">
                  {label}
                </span>
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
