import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { FAQ_ITEMS } from '../data/site'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { cn } from '../lib/cn'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()
  const baseId = useId()

  return (
    <section id="faq" className="relative scroll-mt-24 border-t border-line/70 bg-cream-50/50 py-20 sm:py-24">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Questions"
              title="The things finance leads ask us first."
              body="Still missing something? Ask us directly and a human on the team will answer."
            />
            <Reveal delay={0.08}>
              <a
                href="mailto:hello@kinetix.io?subject=Question%20about%20Kinetix"
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[12.5px] font-semibold text-ink transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-ink/25"
              >
                Email the team
                <span className="font-mono text-[10px] font-normal text-ink-muted">
                  hello@kinetix.io
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.06}>
            <div className="divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-white">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index
                const buttonId = `${baseId}-btn-${index}`
                const panelId = `${baseId}-panel-${index}`
                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="group flex w-full items-start justify-between gap-5 px-4 py-4 text-left transition-colors hover:bg-cream-50/80 sm:px-5"
                      >
                        <span
                          className={cn(
                            'text-[13.5px] font-semibold leading-snug transition-colors sm:text-[14px]',
                            isOpen ? 'text-ink' : 'text-ink/85 group-hover:text-ink',
                          )}
                        >
                          {item.question}
                        </span>
                        <span
                          className={cn(
                            'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors duration-300',
                            isOpen
                              ? 'border-ink bg-ink text-cream'
                              : 'border-line bg-white text-ink-muted group-hover:border-ink/25',
                          )}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" strokeWidth={3} />
                          ) : (
                            <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
                          )}
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 pb-4 pr-12 text-[12.5px] leading-relaxed text-ink-muted sm:px-5 sm:pr-14">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
