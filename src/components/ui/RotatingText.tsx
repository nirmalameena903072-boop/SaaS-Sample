import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

type RotatingTextProps = {
  items: readonly string[]
  intervalMs?: number
  className?: string
}

/**
 * Vertical slot-machine cycler for the hero subheadline.
 * Sizer + clip container share one grid cell, so the line never reflows and the
 * exiting string is masked instead of bleeding into the next line.
 * Animates transform + opacity only, and pauses while the tab is hidden.
 */
export function RotatingText({ items, intervalMs = 2500, className }: RotatingTextProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const longest = items.reduce((a, b) => (b.length > a.length ? b : a), items[0] ?? '')

  useEffect(() => {
    if (reduceMotion || paused) return

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length)
    }, intervalMs)

    return () => window.clearInterval(id)
  }, [items.length, intervalMs, paused, reduceMotion])

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const current = items[index] ?? ''

  return (
    <span
      className={cn('relative inline-flex items-center align-bottom leading-[1.3]', className)}
      aria-live="polite"
      aria-atomic="true"
    >
      {/* Invisible sizer reserves the widest string so nothing shifts mid-cycle */}
      <span aria-hidden="true" className="invisible whitespace-nowrap font-semibold">
        {longest}
      </span>
      <span className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.span
            key={current}
            className="absolute inset-0 flex items-center whitespace-nowrap font-semibold text-ink"
            initial={reduceMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: '-105%', opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {current}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  )
}
