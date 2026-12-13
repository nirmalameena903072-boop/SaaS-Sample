import { useState } from 'react'
import type { ComponentType } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  CircleAlert,
  Landmark,
  Play,
  Plus,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { WORKFLOW_STEPS } from '../data/site'
import { cn } from '../lib/cn'

function ConnectPreview() {
  const sources = [
    { name: 'Chase Business', detail: 'Checking · ****4021', state: 'Connected' },
    { name: 'NetSuite', detail: 'Subsidiary ledger', state: 'Connected' },
    { name: 'Ramp', detail: 'Corporate cards', state: 'Connected' },
    { name: 'AP inbox', detail: 'bills@northwind.co', state: 'Syncing' },
  ]
  return (
    <div className="space-y-2">
      {sources.map((source) => (
        <div
          key={source.name}
          className="flex items-center gap-3 rounded-xl border border-line/80 bg-white px-3 py-2.5"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line bg-cream-50">
            <Landmark className="h-3.5 w-3.5 text-ink-muted" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-ink">{source.name}</p>
            <p className="truncate font-mono text-[9.5px] text-ink-muted/80">{source.detail}</p>
          </div>
          <span
            className={cn(
              'shrink-0 rounded border px-1.5 py-0.5 font-mono text-[8px] font-medium uppercase tracking-[0.1em]',
              source.state === 'Connected'
                ? 'border-[#2F6B4F]/25 bg-[#2F6B4F]/[0.07] text-[#2F6B4F]'
                : 'border-amber-brand/30 bg-amber-brand/[0.07] text-[#9A5709]',
            )}
          >
            {source.state}
          </span>
        </div>
      ))}
      <button
        type="button"
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#D6D0C2] px-3 py-2.5 text-[11.5px] font-semibold text-ink-muted transition-colors hover:border-ink/30 hover:text-ink"
      >
        <Plus className="h-3.5 w-3.5" />
        Add a source
      </button>
    </div>
  )
}

function PolicyPreview() {
  const [threshold, setThreshold] = useState(10000)
  const pct = ((threshold - 1000) / 24000) * 100

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-line/80 bg-white p-3">
        <div className="flex items-baseline justify-between">
          <p className="text-[11.5px] font-semibold text-ink">Approval threshold</p>
          <p className="font-mono text-[13px] font-semibold tracking-[-0.03em] text-ink [font-variant-numeric:tabular-nums]">
            ${threshold.toLocaleString('en-US')}
          </p>
        </div>
        <input
          type="range"
          min={1000}
          max={25000}
          step={500}
          value={threshold}
          onChange={(event) => setThreshold(Number(event.target.value))}
          aria-label="Approval threshold"
          className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ink [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-ink [&::-webkit-slider-thumb]:shadow"
          style={{
            background: `linear-gradient(to right, #D97706 0%, #111 ${pct}%, #E8E3D9 ${pct}%, #E8E3D9 100%)`,
          }}
        />
        <p className="mt-2 text-[10px] leading-relaxed text-ink-muted">
          Anything above this routes to the finance owner. Below it, recurring vendors clear
          automatically.
        </p>
      </div>

      {[
        { label: 'Engineering', rule: 'Software + infra only', on: true },
        { label: 'Sales', rule: 'Client dinners under $400', on: true },
        { label: 'Marketing', rule: 'Blocked: ad spend > $5k', on: false },
      ].map((row) => (
        <div
          key={row.label}
          className="flex items-center gap-2.5 rounded-xl border border-line/80 bg-white px-3 py-2"
        >
          <SlidersHorizontal className="h-3 w-3 shrink-0 text-ink-muted/70" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-ink">{row.label}</p>
            <p className="truncate font-mono text-[9px] text-ink-muted/75">{row.rule}</p>
          </div>
          <span
            className={cn(
              'h-1.5 w-1.5 shrink-0 rounded-full',
              row.on ? 'bg-amber-brand' : 'bg-line',
            )}
          />
        </div>
      ))}
    </div>
  )
}

function ExceptionPreview() {
  const [resolved, setResolved] = useState<string[]>([])
  const rows = [
    { id: 'ex1', title: 'Duplicate invoice · INV-2041', meta: 'Northwind Labs · $8,250', action: 'Merge' },
    { id: 'ex2', title: 'Missing receipt · cursor.com', meta: '$1,980 · 4 days old', action: 'Request' },
    { id: 'ex3', title: 'FX variance · EUR payout', meta: '€42,100 · 0.4% drift', action: 'Accept' },
  ]

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 rounded-lg border border-line/80 bg-white px-2.5 py-1.5">
        <CircleAlert className="h-3 w-3 text-amber-brand" />
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted">
          {rows.length - resolved.length} exceptions · 3,412 cleared
        </p>
        <span className="ml-auto flex items-center gap-1 font-mono text-[8.5px] text-[#2F6B4F]">
          <Check className="h-2.5 w-2.5" />
          99.1%
        </span>
      </div>

      {rows.map((row) => {
        const done = resolved.includes(row.id)
        return (
          <div
            key={row.id}
            className={cn(
              'flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors',
              done ? 'border-line/60 bg-cream-50' : 'border-line/80 bg-white',
            )}
          >
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  'truncate text-[11px] font-semibold',
                  done ? 'text-ink-muted/60 line-through' : 'text-ink',
                )}
              >
                {row.title}
              </p>
              <p className="truncate font-mono text-[9px] text-ink-muted/75">{row.meta}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setResolved((current) =>
                  current.includes(row.id)
                    ? current.filter((id) => id !== row.id)
                    : [...current, row.id],
                )
              }
              aria-pressed={done}
              className={cn(
                'shrink-0 rounded-md border px-2 py-1 text-[9.5px] font-semibold transition-colors',
                done
                  ? 'border-line bg-white text-ink-muted'
                  : 'border-ink bg-ink text-cream hover:bg-[#26241F]',
              )}
            >
              {done ? 'Resolved' : row.action}
            </button>
          </div>
        )
      })}
      <p className="pt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted/60">
        Try the action buttons
      </p>
    </div>
  )
}

const PREVIEWS: Record<number, ComponentType> = {
  0: ConnectPreview,
  1: PolicyPreview,
  2: ExceptionPreview,
}

export function ProductSection() {
  const [step, setStep] = useState(0)
  const reduceMotion = useReducedMotion()
  const Preview = PREVIEWS[step] ?? ConnectPreview

  return (
    <section id="product" className="relative scroll-mt-24 border-y border-line/70 bg-cream-50/50 py-20 sm:py-24">
      <div id="how-it-works" className="absolute -top-20" aria-hidden="true" />
      <div className="shell">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Three moves from spreadsheets
              <br className="hidden sm:block" /> to a close you can trust.
            </>
          }
          body="No rip-and-replace. Kinetix connects to the stack you already run and starts working on the first full day."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-14">
          {/* Steps */}
          <Reveal className="order-2 lg:order-1">
            <ol className="relative space-y-2">
              {WORKFLOW_STEPS.map((item, index) => {
                const isActive = step === index
                return (
                  <li key={item.index}>
                    <button
                      type="button"
                      onClick={() => setStep(index)}
                      aria-expanded={isActive}
                      className={cn(
                        'group w-full rounded-2xl border p-4 text-left transition-[background-color,border-color,box-shadow] duration-300 sm:p-5',
                        isActive
                          ? 'border-line bg-white shadow-card'
                          : 'border-transparent bg-transparent hover:border-line/70 hover:bg-white/60',
                      )}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={cn(
                            'grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[10px] font-semibold transition-colors',
                            isActive
                              ? 'border-ink bg-ink text-cream'
                              : 'border-line bg-cream-50 text-ink-muted',
                          )}
                        >
                          {item.index}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-ink sm:text-[16px]">
                              {item.title}
                            </h3>
                            <ArrowRight
                              className={cn(
                                'ml-auto hidden h-3.5 w-3.5 shrink-0 transition-all duration-300 sm:block',
                                isActive
                                  ? 'translate-x-0 text-ink opacity-100'
                                  : '-translate-x-1 text-ink-muted/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
                              )}
                            />
                          </div>

                          <AnimatePresence initial={false}>
                            {isActive && (
                              <motion.div
                                initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                                exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                                  {item.body}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <p className="mt-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.13em] text-ink-muted/65">
                            <Sparkles className="h-2.5 w-2.5 text-amber-brand" />
                            {item.meta}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ol>

            <div className="mt-6 flex items-center gap-2 pl-1">
              <Play className="h-3 w-3 text-ink-muted/60" />
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-muted/70">
                Interactive preview · select a step
              </p>
            </div>
          </Reveal>

          {/* Preview panel */}
          <Reveal className="order-1 lg:order-2" delay={0.08} y={22}>
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[28px] bg-[radial-gradient(60%_60%_at_50%_20%,rgba(217,119,6,0.07),transparent_70%)]"
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-2xl border border-line bg-cream-50 shadow-card">
                <div className="flex items-center justify-between border-b border-line/80 bg-white px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-line" />
                      <span className="h-1.5 w-1.5 rounded-full bg-line" />
                      <span className="h-1.5 w-1.5 rounded-full bg-line" />
                    </span>
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                      {['Connect', 'Policy', 'Exceptions'][step]}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#2F6B4F]">
                    <span className="h-1 w-1 animate-pulse-dot rounded-full bg-[#2F6B4F]" />
                    Live
                  </span>
                </div>

                <div className="min-h-[286px] p-3 sm:p-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Preview />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-white/70 px-3.5 py-3">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2.6} />
                <p className="text-[11.5px] leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">Median go-live: 1 day.</span> Most
                  teams hand the first reconciled month to their controller within the trial.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
