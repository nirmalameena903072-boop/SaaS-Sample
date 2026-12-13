import { ArrowUpRight, KeyRound, ServerCog, ShieldCheck, FileLock2 } from 'lucide-react'
import { CountUp } from './ui/CountUp'
import { Reveal } from './ui/Reveal'
import { SECURITY_CONTROLS } from '../data/site'

const STATS = [
  {
    label: 'Uptime',
    value: 99.98,
    decimals: 2,
    suffix: '%',
    note: 'Trailing 12 months',
    detail:
      'Measured across the API, the automation engine, and the web app. Incidents published to the status page within 15 minutes.',
  },
  {
    label: 'Saved per week',
    value: 14.2,
    decimals: 1,
    suffix: ' hrs',
    note: 'Per finance team',
    detail:
      'Median hours of manual reconciliation and approval chasing removed for a five-person finance function after 60 days.',
  },
  {
    label: 'Processed',
    value: 2.4,
    decimals: 1,
    prefix: '$',
    suffix: 'B+',
    note: 'Lifetime volume',
    detail:
      'Payments, invoices, and transfers reconciled through Kinetix since 2021. Every dollar carries a signed audit entry.',
  },
]

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'SOC 2 Type II',
    body: 'Audited annually by an independent firm. The full report and bridge letter are available under NDA.',
  },
  {
    icon: FileLock2,
    title: '256-bit encryption',
    body: 'AES-256 at rest, TLS 1.3 in transit, envelope keys rotated every 90 days. No plaintext ever hits a disk.',
  },
  {
    icon: KeyRound,
    title: 'SSO, SCIM, RBAC',
    body: 'Okta, Entra ID, and Google Workspace. Role mapping is enforced server-side, down to the field.',
  },
  {
    icon: ServerCog,
    title: 'Isolated by design',
    body: 'One workspace per tenant region. Data residency in the US, EU, or APAC. No shared model training.',
  },
]

export function SecurityMetrics() {
  return (
    <section
      id="security"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-cream sm:py-24"
    >
      {/* dark-panel texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #FAF8F5 1px, transparent 1px), linear-gradient(to bottom, #FAF8F5 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] max-w-[140vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(217,119,6,0.16),transparent)]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
          <div>
            <Reveal>
              <p className="flex items-center gap-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-cream/50">
                <span className="h-1 w-1 rounded-full bg-amber-brand" />
                Security &amp; scale
              </p>
              <h2 className="mt-4 text-[clamp(1.8rem,4.4vw,3rem)] font-semibold leading-[1.06] tracking-tightest text-cream">
                Your controller signed off.
                <br />
                So did your auditor.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-cream/60">
                Kinetix runs inside the controls your finance team already answers to. Every
                action is attributed, encrypted, and reversible — and the evidence is exportable
                the moment someone asks for it.
              </p>
            </Reveal>

            {/* Animated text #3 — scroll-triggered counters */}
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.08] sm:grid-cols-3">
              {STATS.map((stat, index) => (
                <Reveal key={stat.label} delay={0.06 * index} className="h-full">
                  <div className="group flex h-full flex-col bg-ink px-4 py-5 sm:px-5 sm:py-6">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/45">
                      {stat.label}
                    </p>
                    <p className="mt-2.5 whitespace-nowrap font-mono text-[clamp(1.5rem,3.4vw,1.95rem)] font-semibold leading-none tracking-[-0.045em] text-cream">
                      <CountUp
                        value={stat.value}
                        decimals={stat.decimals}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        duration={1.9}
                      />
                    </p>
                    <p className="mt-2.5 border-t border-white/[0.08] pt-2.5 text-[10.5px] leading-relaxed text-cream/40">
                      {stat.note}
                    </p>
                    <p className="mt-2 hidden text-[10.5px] leading-relaxed text-cream/30 sm:block">
                      {stat.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl border-l border-white/15 pl-4 text-[12px] leading-relaxed text-cream/45">
                Uptime is measured across the API, automation engine, and web app. Incidents are
                published to the{' '}
                <a
                  href="#status"
                  className="text-cream/80 underline decoration-cream/25 underline-offset-2 transition-colors hover:decoration-cream/60"
                >
                  status page
                </a>{' '}
                within 15 minutes.
              </p>
            </Reveal>
          </div>

          {/* Compliance panel */}
          <Reveal delay={0.12} y={22}>
            <div className="rounded-2xl border border-white/[0.12] bg-white/[0.035] p-5 backdrop-blur-sm sm:p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                {PILLARS.map((pillar) => (
                  <div key={pillar.title} className="group">
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.12] bg-white/[0.05] transition-colors duration-300 group-hover:border-amber-brand/40 group-hover:bg-amber-brand/[0.08]">
                      <pillar.icon className="h-4 w-4 text-cream/80" strokeWidth={1.9} />
                    </span>
                    <h3 className="mt-3 text-[13.5px] font-semibold tracking-[-0.01em] text-cream">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-cream/50">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-white/[0.1] pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/40">
                  Control summary
                </p>
                <dl className="mt-3 divide-y divide-white/[0.07]">
                  {SECURITY_CONTROLS.map((control) => (
                    <div
                      key={control.label}
                      className="flex items-baseline justify-between gap-4 py-2"
                    >
                      <dt className="text-[11.5px] text-cream/45">{control.label}</dt>
                      <dd className="text-right font-mono text-[10.5px] text-cream/80">
                        {control.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href="mailto:security@kinetix.io?subject=Security%20documentation%20request"
                className="group mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span>
                  <span className="block text-[12px] font-semibold text-cream">
                    Request the security package
                  </span>
                  <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.12em] text-cream/40">
                    SOC 2 report · DPA · pen test
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-cream/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
