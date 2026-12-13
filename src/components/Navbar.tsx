import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { NAV_LINKS, NAV_SECTION_IDS } from '../data/site'
import { cn } from '../lib/cn'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { AnchorButton } from './ui/Button'

type NavbarProps = {
  onTrial: () => void
}

export function Navbar({ onTrial }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const reduceMotion = useReducedMotion()
  const drawerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useLockBodyScroll(open)

  /* Condense the bar after the hero fold begins. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Scroll-spy for the four primary sections. */
  useEffect(() => {
    const sections = NAV_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        /* Outside the four tracked sections (FAQ, footer, hero) nothing should read as active. */
        setActive(visible ? visible.target.id : null)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.15, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /* Close on Escape and return focus to the trigger. */
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const startTrial = () => {
    setOpen(false)
    onTrial()
  }

  const goTo = (href: string) => {
    setOpen(false)
    const id = href.replace('#', '')
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled || open
            ? 'border-b border-line/80 bg-cream/80 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-cream/0',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="Kinetix home"
            className="shrink-0 rounded-lg transition-opacity hover:opacity-80"
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.replace('#', '')
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200',
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute inset-x-3.5 -bottom-px h-px origin-center bg-ink transition-transform duration-300 ease-editorial',
                      isActive ? 'scale-x-100' : 'scale-x-0',
                    )}
                    aria-hidden="true"
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#login"
              className="hidden h-9 items-center rounded-full px-3.5 text-[13.5px] font-medium text-ink-muted transition-colors hover:bg-ink/[0.05] hover:text-ink sm:inline-flex"
            >
              Log in
            </a>
            <AnchorButton
              href="#pricing"
              size="sm"
              className="hidden px-4 sm:inline-flex"
            >
              Start Free Trial
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AnchorButton>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_1px_2px_rgba(17,17,17,0.06)] transition-colors hover:border-[#D7D1C4] hover:bg-cream-50 md:hidden"
            >
              {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-ink/25 backdrop-blur-[2px]"
            />
            <motion.div
              ref={drawerRef}
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={reduceMotion ? { opacity: 0 } : { y: -12, opacity: 0 }}
              animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { y: -8, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-[68px] overflow-hidden rounded-2xl border border-line bg-white shadow-lift"
            >
              <nav aria-label="Mobile" className="flex flex-col p-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault()
                      goTo(link.href)
                    }}
                    className="flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-cream-100"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-ink-muted/60" />
                  </a>
                ))}
              </nav>

              <div className="border-t border-line/80 p-3">
                <div className="flex flex-col gap-2">
                  <AnchorButton href="#login" variant="outline" size="md" className="w-full">
                    Log in
                  </AnchorButton>
                  <button
                    type="button"
                    onClick={startTrial}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-[13.5px] font-semibold text-cream transition-colors hover:bg-[#26241F]"
                  >
                    Start Free Trial
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted/70">
                  14 days · No card required
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
