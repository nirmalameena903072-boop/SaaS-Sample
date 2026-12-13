import { ArrowRight, CalendarDays, Check } from 'lucide-react'
import { Reveal } from './ui/Reveal'

type FinalCtaProps = {
  onTrial: () => void
  onDemo: () => void
}

export function FinalCta({ onTrial, onDemo }: FinalCtaProps) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="shell">
        <Reveal y={22}>
          <div className="relative overflow-hidden rounded-2xl border border-ink bg-ink px-5 py-12 text-center sm:px-10 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #FAF8F5 1px, transparent 1px), linear-gradient(to bottom, #FAF8F5 1px, transparent 1px)',
                backgroundSize: '64px 64px',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-1/2 h-[300px] w-[560px] max-w-[120vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(217,119,6,0.22),transparent)]"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-xl">
              <p className="flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/45">
                <span className="h-1 w-1 animate-pulse-dot rounded-full bg-amber-brand" />
                Q4 close starts soon
              </p>
              <h2 className="mt-4 text-[clamp(1.75rem,5vw,2.75rem)] font-semibold leading-[1.06] tracking-tightest text-cream">
                Stop closing the month by hand.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-cream/60">
                Connect a bank and a ledger, and watch the reconciliation run itself. Full
                access for 14 days, no card required.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={onTrial}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-cream px-6 text-[14px] font-semibold text-ink transition-[transform,background-color] duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-white sm:w-auto"
                >
                  Start 14-Day Free Trial
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={onDemo}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-[14px] font-semibold text-cream transition-[transform,background-color,border-color] duration-300 ease-editorial hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.06] sm:w-auto"
                >
                  <CalendarDays className="h-4 w-4 text-cream/70" />
                  Book a Demo
                </button>
              </div>

              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                {['No credit card', 'Setup in 30 minutes', 'Cancel in-app'].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-cream/45"
                  >
                    <Check className="h-2.5 w-2.5 text-amber-brand" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
