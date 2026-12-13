import type { MouseEvent } from 'react'
import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, ChevronRight, PlayCircle, ShieldCheck } from 'lucide-react'
import { ProductDashboard } from './ProductDashboard'
import { RotatingText } from './ui/RotatingText'
import { ROTATING_VALUES } from '../data/site'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { cn } from '../lib/cn'

type HeroProps = {
  onTrial: () => void
  onDemo: () => void
}

const HEADLINE_WORDS = ['Financial', 'operations', 'that', 'run', 'themselves.']

const wordContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.075, delayChildren: 0.08 },
  },
}

const wordChild = {
  hidden: { y: '110%', opacity: 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero({ onTrial, onDemo }: HeroProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 0.95', 'end 0.35'],
  })

  /* Rest tilt 14deg → flat 0deg as the mockup is scrolled into the fold. */
  const rawTilt = useTransform(scrollYProgress, [0, 0.55], [14, 0], { clamp: true })
  /* Never scale above 1: the card must always fit the stage, on every viewport. */
  const restScale = isDesktop ? 0.97 : 0.88
  const rawScale = useTransform(scrollYProgress, [0, 0.55], [restScale, 1], { clamp: true })
  const tilt = useSpring(rawTilt, { stiffness: 140, damping: 26, mass: 0.6 })
  const scale = useSpring(rawScale, { stiffness: 140, damping: 26, mass: 0.6 })

  /* Pointer-tracked sheen, desktop only. */
  const pointerX = useMotionValue(50)
  const pointerY = useMotionValue(0)
  const glare = useMotionTemplate`radial-gradient(560px circle at ${pointerX}% ${pointerY}%, rgba(255,255,255,0.55), transparent 62%)`

  const onPointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100)
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100)
  }

  return (
    <section id="top" className="relative overflow-hidden pt-[104px] sm:pt-[120px]">
      {/* Warm ambient field behind the fold */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(120%_70%_at_50%_-10%,#FFFFFF_0%,#FAF8F5_48%,#FAF8F5_100%)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-[0.55] mask-fade-b" aria-hidden="true" />

      <div className="shell relative">
        <div className="mx-auto max-w-3xl text-center">
          {/* Eyebrow */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <a
              href="#security"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/80 py-1 pl-1.5 pr-3 text-[11.5px] shadow-[0_1px_2px_rgba(17,17,17,0.04)] backdrop-blur transition-colors hover:border-[#D7D1C4] hover:bg-white"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2 py-[3px] font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-cream">
                <span className="h-1 w-1 animate-pulse-dot rounded-full bg-amber-brand" />
                New
              </span>
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Kinetix Engine 2.4
              </span>
              <ChevronRight className="h-3 w-3 text-ink-muted/60 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Animated headline #1 */}
          <h1 className="mt-6 text-[clamp(2.35rem,7.4vw,4.6rem)] font-semibold leading-[0.98] tracking-tightest text-ink">
            <motion.span
              variants={wordContainer}
              initial={reduceMotion ? 'show' : 'hidden'}
              animate="show"
              className="inline-flex flex-wrap justify-center gap-x-[0.24em] gap-y-1"
            >
              {HEADLINE_WORDS.map((word, index) => (
                <span key={word} className="inline-block overflow-hidden py-[0.06em] leading-[1.02]">
                  <motion.span
                    variants={
                      reduceMotion
                        ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
                        : wordChild
                    }
                    className={cn(
                      'inline-block',
                      index === HEADLINE_WORDS.length - 1 && 'text-ink',
                    )}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </h1>

          {/* Subheadline + Animated text #2 */}
          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 flex max-w-[36rem] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[clamp(0.95rem,2.4vw,1.075rem)] leading-relaxed text-ink-muted"
          >
            <span>Kinetix handles</span>
            <RotatingText items={ROTATING_VALUES} className="text-[1.05em]" />
            <span>— plus the approvals, receipts, and audit trail that come with them.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center justify-center gap-2.5 sm:flex-row"
          >
            <button
              type="button"
              onClick={onTrial}
              className="group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 text-[14.5px] font-semibold text-cream shadow-[0_2px_4px_rgba(17,17,17,0.14)] transition-[transform,background-color,box-shadow] duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-[#26241F] hover:shadow-[0_14px_30px_-14px_rgba(17,17,17,0.6)] sm:w-auto"
            >
              Start 14-Day Free Trial
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={onDemo}
              className="group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-6 text-[14.5px] font-semibold text-ink transition-[transform,border-color,background-color] duration-300 ease-editorial hover:-translate-y-0.5 hover:border-[#CFC8B8] hover:bg-cream-50 sm:w-auto"
            >
              <PlayCircle className="h-4 w-4 text-ink-muted transition-colors group-hover:text-ink" />
              Book a Demo
            </button>
          </motion.div>

          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.13em] text-ink-muted/75"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3 w-3" />
              SOC 2 Type II
            </span>
            <span className="hidden h-2.5 w-px bg-line sm:block" />
            <span>No credit card</span>
            <span className="hidden h-2.5 w-px bg-line sm:block" />
            <span>Setup in 30 min</span>
          </motion.p>
        </div>
      </div>

      {/* ---------- 3D scroll stage ---------- */}
      <div className="relative mt-12 sm:mt-16">
        <div
          ref={stageRef}
          className="mx-auto w-full max-w-[1240px] overflow-x-clip overscroll-x-contain px-3 sm:px-6 lg:px-10"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            style={
              reduceMotion
                ? undefined
                : {
                    rotateX: tilt,
                    scale,
                    transformOrigin: '50% 0%',
                    transformStyle: 'preserve-3d',
                  }
            }
            onMouseMove={onPointerMove}
            className="relative"
          >
            {/* floor shadow */}
            <div
              className="pointer-events-none absolute -inset-x-2 bottom-0 top-10 -z-10 rounded-[32px] bg-ink/25 blur-[60px]"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl ring-1 ring-ink/[0.06]">
              <ProductDashboard />
              <motion.div
                className="pointer-events-none absolute inset-0 z-10 hidden opacity-70 lg:block"
                style={{ background: glare }}
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>

        {/* caption strip */}
        <div className="shell mt-8 flex flex-col items-center gap-2 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted/60">
            Live product · Northwind Labs workspace
          </p>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-line to-transparent" />
        </div>
      </div>
    </section>
  )
}
