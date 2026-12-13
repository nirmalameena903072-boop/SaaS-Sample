import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { PLANS } from '../data/site'
import type { Plan } from '../data/site'
import { cn } from '../lib/cn'

type Billing = 'monthly' | 'annual'

type PricingProps = {
  onSelectPlan: (planName: string) => void
  onTalkToSales: () => void
}

function formatPrice(amount: number): string {
  return Number.isInteger(amount) ? `${amount}` : amount.toFixed(2)
}

function PlanCard({
  plan,
  billing,
  onSelect,
  onSales,
}: {
  plan: Plan
  billing: Billing
  onSelect: () => void
  onSales: () => void
}) {
  const featured = plan.featured === true
  const amount = billing === 'monthly' ? plan.monthly : plan.annual
  const isCustom = amount === null
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={cn(
        'relative flex h-full flex-col rounded-2xl p-5 transition-[transform,box-shadow,border-color] duration-500 ease-editorial sm:p-6',
        featured
          ? 'border border-ink bg-ink text-cream shadow-lift lg:-my-3 lg:py-9'
          : 'border border-line bg-white shadow-card hover:-translate-y-1 hover:shadow-lift',
      )}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink bg-cream px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink shadow-sm lg:-top-3.5">
          <span className="h-1 w-1 animate-pulse-dot rounded-full bg-amber-brand" />
          Most teams pick this
        </span>
      )}

      <div className="flex items-baseline justify-between">
        <h3
          className={cn(
            'text-[16px] font-semibold tracking-[-0.02em]',
            featured ? 'text-cream' : 'text-ink',
          )}
        >
          {plan.name}
        </h3>
        {plan.id === 'starter' && (
          <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink-muted">
            Trial ready
          </span>
        )}
        {plan.id === 'enterprise' && (
          <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink-muted">
            Custom
          </span>
        )}
      </div>

      <p
        className={cn(
          'mt-2 min-h-[36px] text-[11.5px] leading-relaxed',
          featured ? 'text-cream/55' : 'text-ink-muted',
        )}
      >
        {plan.tagline}
      </p>

      {/* Price block */}
      <div className="mt-5 flex h-[68px] items-end">
        {isCustom ? (
          <div>
            <p
              className={cn(
                'font-mono text-[30px] font-semibold leading-none tracking-[-0.045em]',
                featured ? 'text-cream' : 'text-ink',
              )}
            >
              Custom
            </p>
            <p className="mt-1.5 text-[10.5px] text-ink-muted">{plan.priceNote}</p>
          </div>
        ) : (
          <div className="min-w-0">
            <div className="flex items-baseline gap-1">
              <span
                className={cn(
                  'font-mono text-[17px] font-medium',
                  featured ? 'text-cream/60' : 'text-ink-muted',
                )}
              >
                $
              </span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${plan.id}-${billing}`}
                  initial={reduceMotion ? { opacity: 0 } : { y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { y: -10, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'inline-block font-mono text-[36px] font-semibold leading-none tracking-[-0.045em] [font-variant-numeric:tabular-nums]',
                    featured ? 'text-cream' : 'text-ink',
                  )}
                >
                  {formatPrice(amount)}
                </motion.span>
              </AnimatePresence>
              <span
                className={cn(
                  'text-[12px] font-medium',
                  featured ? 'text-cream/55' : 'text-ink-muted',
                )}
              >
                /mo
              </span>
            </div>
            <p
              className={cn(
                'mt-1.5 flex items-center gap-1.5 text-[10.5px]',
                featured ? 'text-cream/45' : 'text-ink-muted',
              )}
            >
              {billing === 'annual' ? (
                <>
                  billed annually ·{' '}
                  <span className={featured ? 'text-cream/70' : 'text-ink'}>
                    ${formatPrice(amount * 12)}/yr
                  </span>
                </>
              ) : (
                <>billed monthly · cancel anytime</>
              )}
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={isCustom ? onSales : onSelect}
        className={cn(
          'group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold transition-[transform,background-color,border-color,box-shadow] duration-300 ease-editorial',
          featured
            ? 'bg-cream text-ink hover:-translate-y-0.5 hover:bg-white'
            : isCustom
              ? 'border border-line bg-white text-ink hover:-translate-y-0.5 hover:border-ink/30'
              : 'bg-ink text-cream hover:-translate-y-0.5 hover:bg-[#26241F]',
        )}
      >
        {isCustom ? 'Talk to Sales' : plan.cta}
        {isCustom ? (
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        ) : (
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        )}
      </button>

      {!isCustom && (
        <p
          className={cn(
            'mt-2 text-center font-mono text-[9px] uppercase tracking-[0.12em]',
            featured ? 'text-cream/35' : 'text-ink-muted/60',
          )}
        >
          14-day trial · no card
        </p>
      )}
      {isCustom && (
        <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted/60">
          annual contract
        </p>
      )}

      <ul
        className={cn(
          'mt-6 space-y-2.5 border-t pt-5',
          featured ? 'border-white/[0.12]' : 'border-line/80',
        )}
      >
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check
              className={cn(
                'mt-0.5 h-3.5 w-3.5 shrink-0',
                featured ? 'text-amber-brand' : 'text-ink',
              )}
              strokeWidth={2.8}
            />
            <span
              className={cn(
                'text-[11.5px] leading-relaxed',
                featured ? 'text-cream/75' : 'text-ink-muted',
              )}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Pricing({ onSelectPlan, onTalkToSales }: PricingProps) {
  const [billing, setBilling] = useState<Billing>('monthly')
  const reduceMotion = useReducedMotion()
  const switchId = useId()

  return (
    <section id="pricing" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-col items-center gap-7">
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title="Priced for the team you have now."
            body="Start on a trial, upgrade when the close speed shows up in your numbers. Annual billing takes 20% off every seat."
          />

          {/* Billing toggle */}
          <Reveal delay={0.06}>
            <div className="flex flex-col items-center gap-2.5">
              <div
                role="radiogroup"
                aria-label="Billing period"
                className="flex items-center gap-1 rounded-full border border-line bg-white p-1 shadow-[0_1px_2px_rgba(17,17,17,0.04)]"
              >
                {(['monthly', 'annual'] as Billing[]).map((option) => {
                  const selected = billing === option
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setBilling(option)}
                      className={cn(
                        'relative inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold capitalize transition-colors duration-300',
                        selected ? 'text-cream' : 'text-ink-muted hover:text-ink',
                        'isolate',
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId={reduceMotion ? undefined : `billing-pill-${switchId}`}
                          transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.6 }}
                          className="absolute inset-0 rounded-full bg-ink shadow-[0_1px_2px_rgba(17,17,17,0.2)]"
                        />
                      )}
                      <span className="relative z-10">{option}</span>
                      {option === 'annual' && (
                        <span
                          className={cn(
                            'relative z-10 rounded px-1 py-px font-mono text-[8.5px] font-semibold uppercase tracking-[0.08em] transition-colors',
                            selected
                              ? 'bg-amber-brand text-ink'
                              : 'bg-amber-brand/10 text-[#9A5709]',
                          )}
                        >
                          −20%
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              <p aria-live="polite" className="h-4 font-mono text-[9.5px] uppercase tracking-[0.13em] text-ink-muted/70">
                {billing === 'annual'
                  ? 'Annual billing · 20% saved on Starter and Growth'
                  : 'Monthly billing · switch to annual anytime'}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-10 grid max-w-[560px] gap-4 lg:max-w-none lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.id} delay={0.06 * index} y={24} className="h-full">
              <PlanCard
                plan={plan}
                billing={billing}
                onSelect={() => onSelectPlan(plan.name)}
                onSales={onTalkToSales}
              />
            </Reveal>
          ))}
        </div>

        {/* Footnotes */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-8 grid max-w-3xl gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-3 sm:p-5">
            {[
              ['No card to start', 'Trial runs the full Growth plan.'],
              ['Usage that scales', 'Extra transactions billed at $0.004 each.'],
              ['Cancel in-app', 'Monthly plans stop at the end of the term.'],
            ].map(([title, body]) => (
              <div key={title} className="flex items-start gap-2">
                <Minus className="mt-1.5 h-3 w-3 shrink-0 text-amber-brand" strokeWidth={3} />
                <div>
                  <p className="text-[11.5px] font-semibold text-ink">{title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-ink-muted">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
