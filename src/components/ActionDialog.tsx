import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Loader2, Lock, X } from 'lucide-react'
import { Logo } from './Logo'
import { cn } from '../lib/cn'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'

export type DialogMode = 'trial' | 'demo' | 'login'

export type DialogRequest = {
  mode: DialogMode
  plan?: string
}

type ActionDialogProps = {
  request: DialogRequest | null
  onClose: () => void
}

const COPY: Record<
  DialogMode,
  {
    eyebrow: string
    title: string
    body: string
    submit: string
    successTitle: string
    successBody: string
  }
> = {
  trial: {
    eyebrow: 'Start free trial',
    title: 'Your workspace is 30 seconds away.',
    body: '14 days of the full Growth feature set. No card, no implementation call, no pressure.',
    submit: 'Create workspace',
    successTitle: 'Check your inbox.',
    successBody:
      'We sent a magic link to finish setup. It expires in 30 minutes, and nothing was charged.',
  },
  demo: {
    eyebrow: 'Book a demo',
    title: 'See Kinetix on your own numbers.',
    body: '30 minutes with a solutions engineer. We walk through your close process and map the automation.',
    submit: 'Request demo',
    successTitle: 'Request received.',
    successBody:
      'A solutions engineer will reply within one business day with two or three times that work for you.',
  },
  login: {
    eyebrow: 'Log in',
    title: 'Welcome back.',
    body: 'Enter your work email and we will send a single-use sign-in link to your workspace.',
    submit: 'Send sign-in link',
    successTitle: 'Sign-in link sent.',
    successBody:
      'Open the email on this device to continue. Links expire after 30 minutes for security.',
  },
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ActionDialog({ request, onClose }: ActionDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const open = request !== null

  useLockBodyScroll(open)

  /* Escape to dismiss, plus a light focus trap inside the panel. */
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose, open])

  return (
    <AnimatePresence>
      {open && request && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close dialog"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-[#161513]/45 backdrop-blur-[3px]"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={COPY[request.mode].eyebrow}
            initial={reduceMotion ? { opacity: 0 } : { y: 24, opacity: 0, scale: 0.985 }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: 14, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92dvh] w-full max-w-[460px] overflow-y-auto rounded-t-2xl border border-line bg-white shadow-lift sm:rounded-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line/80 bg-white/95 px-5 py-4 backdrop-blur">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-8 w-8 place-items-center rounded-full text-ink-muted transition-colors hover:bg-cream-100 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <DialogForm
              key={`${request.mode}-${request.plan ?? ''}`}
              mode={request.mode}
              plan={request.plan}
              onClose={onClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

type DialogFormProps = {
  mode: DialogMode
  plan?: string
  onClose: () => void
}

function DialogForm({ mode, plan, onClose }: DialogFormProps) {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle')
  const emailRef = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const emailId = useId()
  const companyId = useId()

  /* Remounted per request, so focusing once on mount is enough. */
  useEffect(() => {
    const timer = window.setTimeout(() => emailRef.current?.focus(), 180)
    return () => window.clearTimeout(timer)
  }, [])

  const copy = COPY[mode]

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Enter a valid work email, for example you@company.com')
      emailRef.current?.focus()
      return
    }
    if (mode !== 'login' && company.trim().length < 2) {
      setError('Add your company name so we can set up the workspace.')
      return
    }

    setError(null)
    setStatus('submitting')
    window.setTimeout(() => setStatus('done'), 850)
  }

  if (status === 'done') {
    return (
      <div className="px-5 py-8 text-center sm:px-6">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-amber-brand/10">
          <Check className="h-6 w-6 text-amber-brand" strokeWidth={2.4} />
        </span>
        <h2 className="mt-4 text-[22px] font-semibold tracking-tightest text-ink">
          {copy.successTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-[34ch] text-[13.5px] leading-relaxed text-ink-muted">
          {copy.successBody}
        </p>
        <p className="mx-auto mt-4 max-w-full truncate rounded-lg border border-line bg-cream-50 px-3 py-2 font-mono text-[11.5px] text-ink-muted">
          {email.trim()}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-cream transition-colors hover:bg-[#26241F]"
        >
          Done
        </button>
      </div>
    )
  }

  return (
    <div className="px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted">
        {copy.eyebrow}
        {plan ? ` · ${plan}` : ''}
      </p>
      <h2
        id={titleId}
        className="mt-2 text-[23px] font-semibold leading-[1.15] tracking-tightest text-ink"
      >
        {copy.title}
      </h2>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{copy.body}</p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
        <div>
          <label htmlFor={emailId} className="mb-1.5 block text-[11.5px] font-semibold text-ink">
            Work email
          </label>
          <input
            ref={emailRef}
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) setError(null)
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${emailId}-error` : undefined}
            className={cn(
              'h-11 w-full rounded-xl border bg-cream-50 px-3.5 text-[14px] text-ink outline-none transition-colors placeholder:text-ink-muted/50',
              error ? 'border-[#B94A32]' : 'border-line focus:border-ink',
            )}
          />
        </div>

        {mode !== 'login' && (
          <div>
            <label htmlFor={companyId} className="mb-1.5 block text-[11.5px] font-semibold text-ink">
              Company
            </label>
            <input
              id={companyId}
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Northwind Labs"
              value={company}
              onChange={(event) => {
                setCompany(event.target.value)
                if (error) setError(null)
              }}
              className="h-11 w-full rounded-xl border border-line bg-cream-50 px-3.5 text-[14px] text-ink outline-none transition-colors placeholder:text-ink-muted/50 focus:border-ink"
            />
          </div>
        )}

        {error && (
          <p id={`${emailId}-error`} role="alert" className="text-[12px] font-medium text-[#B94A32]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-[13.5px] font-semibold text-cream transition-colors hover:bg-[#26241F] disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Working…
            </>
          ) : (
            <>
              {copy.submit}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-muted/80">
        <Lock className="mt-px h-3 w-3 shrink-0" />
        {mode === 'login'
          ? 'Single-use links. We never ask for a password.'
          : 'SOC 2 Type II. We use this only to set up your workspace.'}
      </p>
    </div>
  )
}
