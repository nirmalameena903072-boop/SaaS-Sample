import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  FileCheck2,
  Fingerprint,
  Lock,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { cn } from '../lib/cn'

/* ---------------------------------------------------------------------------
   Interactive spend-control toggles
--------------------------------------------------------------------------- */
type Rule = {
  id: string
  label: string
  detail: string
  on: boolean
}

const INITIAL_RULES: Rule[] = [
  { id: 'cards', label: 'Auto-issue virtual cards', detail: 'Per vendor, one-time use', on: true },
  { id: 'receipts', label: 'Require receipts over $75', detail: 'Slack + email nudge', on: true },
  { id: 'travel', label: 'Block out-of-policy travel', detail: 'Deny at checkout', on: false },
]

function SpendControls() {
  const [rules, setRules] = useState(INITIAL_RULES)
  const reduceMotion = useReducedMotion()

  const toggle = (id: string) => {
    setRules((current) =>
      current.map((rule) => (rule.id === id ? { ...rule, on: !rule.on } : rule)),
    )
  }

  const activeCount = rules.filter((rule) => rule.on).length

  return (
    <div className="mt-6 space-y-2">
      {rules.map((rule) => (
        <div
          key={rule.id}
          className={cn(
            'flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-300',
            rule.on ? 'border-line bg-cream-50' : 'border-line/70 bg-white',
          )}
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-semibold text-ink">{rule.label}</p>
            <p className="truncate text-[10.5px] text-ink-muted/80">{rule.detail}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={rule.on}
            aria-label={`${rule.label} — ${rule.on ? 'on' : 'off'}`}
            onClick={() => toggle(rule.id)}
            className={cn(
              'relative h-[22px] w-[38px] shrink-0 rounded-full border transition-colors duration-300',
              rule.on ? 'border-ink bg-ink' : 'border-line bg-[#EDE9E1]',
            )}
          >
            <motion.span
              layout={!reduceMotion}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 620, damping: 34, mass: 0.5 }
              }
              className={cn(
                'absolute top-1/2 h-[16px] w-[16px] -translate-y-1/2 rounded-full bg-white shadow-sm',
                rule.on ? 'left-[19px]' : 'left-[3px]',
              )}
            />
          </button>
        </div>
      ))}
      <p
        aria-live="polite"
        className="flex items-center gap-1.5 pt-1 font-mono text-[9.5px] uppercase tracking-[0.13em] text-ink-muted/70"
      >
        <span className={cn('h-1.5 w-1.5 rounded-full', activeCount > 0 ? 'bg-amber-brand' : 'bg-line')} />
        {activeCount} of {rules.length} policies enforced live
      </p>
    </div>
  )
}

/* ---------------------------------------------------------------------------
   Reconciliation preview
--------------------------------------------------------------------------- */
function ReconciliationPreview() {
  const rows = [
    { label: 'Bank feed · Chase ****4021', sub: '148 transactions', state: 'matched' },
    { label: 'Ledger · NetSuite sync', sub: '146 posted', state: 'matched' },
    { label: 'Invoice INV-2041 · Northwind', sub: '2 exceptions', state: 'review' },
  ] as const

  return (
    <div className="mt-6 rounded-xl border border-line bg-cream-50 p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <RefreshCw className="h-3 w-3 text-ink-muted" />
          <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-ink-muted">
            Overnight run
          </p>
        </div>
        <span className="flex items-center gap-1 rounded border border-[#2F6B4F]/25 bg-[#2F6B4F]/[0.07] px-1.5 py-px font-mono text-[8px] font-medium text-[#2F6B4F]">
          <Check className="h-2 w-2" />
          99.2% matched
        </span>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center gap-2 rounded-lg border border-line/70 bg-white px-2 py-1.5"
          >
            <span
              className={cn(
                'h-1.5 w-1.5 shrink-0 rounded-full',
                row.state === 'matched' ? 'bg-[#2F6B4F]' : 'bg-amber-brand',
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10.5px] font-medium text-ink">{row.label}</p>
              <p className="truncate font-mono text-[8.5px] text-ink-muted/75">{row.sub}</p>
            </div>
            <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.1em] text-ink-muted/60">
              {row.state === 'matched' ? 'cleared' : 'queue'}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#E8E3D9]">
        <motion.div
          initial={{ width: '18%' }}
          whileInView={{ width: '99.2%' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="h-full appearance-none rounded-full bg-ink"
        />
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------------
   Audit log snippet
--------------------------------------------------------------------------- */
const LOG_LINES = [
  { time: '09:41:02', actor: 'engine', action: 'reconcile.batch', detail: '148/149 matched', ok: true },
  { time: '09:41:07', actor: 'm.chen', action: 'approval.grant', detail: 'inv_2041 · $8,250', ok: true },
  { time: '09:41:11', actor: 'policy', action: 'spend.block', detail: 'over_limit · $14,900', ok: false },
  { time: '09:41:12', actor: 'system', action: 'audit.seal', detail: 'sha256:4f9c…a12e', ok: true },
]

function AuditLog() {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-[#26241F] bg-[#161513]">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Lock className="h-2.5 w-2.5 text-cream/40" />
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/45">
            audit.jsonl
          </p>
        </div>
        <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#7FB08C]">
          append-only
        </p>
      </div>
      <div className="space-y-1 px-3 py-2.5">
        {LOG_LINES.map((line) => (
          <div key={`${line.time}-${line.action}`} className="flex items-center gap-1.5">
            <span className="shrink-0 font-mono text-[8.5px] text-cream/30">{line.time}</span>
            <span className="shrink-0 font-mono text-[8.5px] text-cream/55">{line.actor}</span>
            <span
              className={cn(
                'truncate font-mono text-[8.5px]',
                line.ok ? 'text-[#8FBF9B]' : 'text-[#E0A070]',
              )}
            >
              {line.action}
            </span>
            <span className="ml-auto hidden shrink-0 truncate font-mono text-[8.5px] text-cream/35 sm:block">
              {line.detail}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 border-t border-white/[0.08] px-3 py-1.5">
        <Fingerprint className="h-2.5 w-2.5 text-cream/35" />
        <p className="font-mono text-[8px] text-cream/35">Signed · immutable · exportable</p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------------
   Bento grid
--------------------------------------------------------------------------- */
export function BentoFeatures() {
  return (
    <section id="features" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Inside the platform"
            title={
              <>
                The work between the ledger
                <br className="hidden sm:block" /> and the bank statement.
              </>
            }
            body="Three surfaces do most of the heavy lifting: matching, policy enforcement, and the record that proves both happened."
          />
          <Reveal delay={0.1}>
            <a
              href="#how-it-works"
              className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink"
            >
              See the workflow
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Card 1 — wide reconciliation */}
          <Reveal className="lg:col-span-7" y={22}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-editorial hover:-translate-y-1 hover:border-[#D9D3C6] hover:shadow-lift sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-cream-50">
                    <RefreshCw className="h-4 w-4 text-ink" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.025em] text-ink">
                      Automated Reconciliation
                    </h3>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-ink-muted/70">
                      Engine 2.4 · continuous
                    </p>
                  </div>
                </div>
                <span className="hidden rounded-full border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted sm:block">
                  Core
                </span>
              </div>

              <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-ink-muted">
                Every feed, ledger entry, and invoice is matched on amount, vendor, reference,
                and date — on a loop, not at month end. Exceptions land in one queue with the
                reason attached.
              </p>

              <ReconciliationPreview />

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-line/70 pt-4">
                {['Rules you can audit', 'Multi-entity aware', 'Reads your GL'].map((item) => (
                  <li key={item} className="flex items-center gap-1.5 text-[11.5px] text-ink-muted">
                    <Check className="h-3 w-3 text-ink" strokeWidth={2.6} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Card 2 — spend controls */}
          <Reveal className="lg:col-span-5" y={22} delay={0.06}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-editorial hover:-translate-y-1 hover:border-[#D9D3C6] hover:shadow-lift sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-cream-50">
                  <ShieldCheck className="h-4 w-4 text-ink" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.025em] text-ink">
                    Role-Based Spend Controls
                  </h3>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-ink-muted/70">
                    Try the toggles
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[13.5px] leading-relaxed text-ink-muted">
                Policy lives in code, not in a PDF nobody opens. Set limits by role, vendor, and
                category — enforcement happens before the card is charged.
              </p>

              <SpendControls />
            </article>
          </Reveal>

          {/* Card 3 — audit trail */}
          <Reveal className="lg:col-span-12" y={22} delay={0.04}>
            <article className="grid h-full gap-6 rounded-2xl border border-line bg-white p-5 shadow-card transition-[border-color,box-shadow] duration-500 ease-editorial hover:border-[#D9D3C6] hover:shadow-lift sm:p-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-cream-50">
                    <FileCheck2 className="h-4 w-4 text-ink" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.025em] text-ink">
                      Instant Audit Trails
                    </h3>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-ink-muted/70">
                      Immutable · hash-anchored
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-ink-muted">
                  Every approval, policy block, and manual override writes a signed log entry
                  with the actor, the amount, and the rule that fired. Export it for auditors
                  in one click — or hand them read-only access.
                </p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {[
                    'SHA-256 anchored entries',
                    'CSV, JSON, and PDF export',
                    'Scoped auditor accounts',
                    'Retention up to 7 years',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 text-[11.5px] text-ink-muted"
                    >
                      <Check className="h-3 w-3 shrink-0 text-ink" strokeWidth={2.6} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <AuditLog />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
