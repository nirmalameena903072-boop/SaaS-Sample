import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

type CountUpProps = {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

/**
 * Counts from 0 to `value` the first time it scrolls into view.
 * The final frame is rendered from props directly, so there is no flash of
 * a stale value when the animation settles.
 */
export function CountUp({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.8,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px -12% 0px' })
  const reduceMotion = useReducedMotion()
  const [frame, setFrame] = useState<number | null>(null)

  const done = frame !== null && Math.abs(frame - value) < 0.0001
  const display = reduceMotion ? value : done ? value : (frame ?? 0)

  useEffect(() => {
    if (!inView || reduceMotion) return

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setFrame(latest),
      onComplete: () => setFrame(value),
    })

    return () => controls.stop()
  }, [duration, inView, reduceMotion, value])

  return (
    <span ref={ref} className={cn(className)} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}
