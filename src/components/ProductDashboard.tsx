import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CreditCard,
  Download,
  LayoutGrid,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Sparkles,
  TrendingUp,
  ChartNoAxesColumn,
  Users,
  X,
} from 'lucide-react'
import { buildChart, formatAxisTick } from '../lib/chart'
import { cn } from '../lib/cn'

type Period = '7D' | '30D' | '90D'

type Series = {
  inflow: number[]
  outflow: number[]
  labels: string[]
  total: string
  delta: string
  axisMax: number
}

const SERIES: Record<Period, Series> = {
  '7D': {
    inflow: [28, 34, 31, 46, 43, 58, 67],
    outflow: [18, 22, 19, 27, 25, 31, 29],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    total: '$284.6k',
    delta: '+8.4%',
    axisMax: 80,
  },
  '30D': {
    inflow: [118, 136, 128, 158, 149, 176, 192, 184, 210, 228, 222, 246],
    outflow: [86, 98, 92, 104, 99, 112, 118, 114, 126, 133, 128, 138],
    labels: ['Nov 12', 'Nov 17', 'Nov 22', 'Nov 27', 'Dec 2', 'Dec 7', 'Dec 12'],
    total: '$1.94M',
    delta: '+12.1%',
    axisMax: 280,
  },
  '90D': {
    inflow: [402, 458, 436, 512, 548, 528, 598, 574, 628, 676, 658, 724],
    outflow: [318, 352, 336, 388, 402, 396, 428, 418, 448, 476, 462, 498],
    labels: ['Sep 15', 'Oct 1', 'Oct 15', 'Nov 1', 'Nov 15', 'Dec 1', 'Dec 12'],
    total: '$5.62M',
    delta: '+16.8%',
    axisMax: 800,
  },
}

type ApprovalStatus = 'pending' | 'approved' | 'declined' | 'auto'

type Approval = {
  id: string
  vendor: string
  initials: string
  kind: string
  amount: string
  meta: string
  status: ApprovalStatus
}

const INITIAL_APPROVALS: Approval[] = [
  {
    id: 'a1',
    vendor: 'Ramp Inc.',
    initials: 'RA',
    kind: 'Card payment',
    amount: '$12,400.00',
    meta: 'Above $10k threshold · 1 approval needed',
    status: 'pending',
  },
  {
    id: 'a2',
    vendor: 'Northwind Labs',
    initials: 'NL',
    kind: 'Invoice INV-2041',
    amount: '$8,250.00',
    meta: 'Matched to PO-8841 · 2 of 2 approvers',
    status: 'pending',
  },
  {
    id: 'a3',
    vendor: 'Figma',
    initials: 'FG',
    kind: 'Annual software',
    amount: '$3,150.00',
    meta: 'Recurring vendor · policy pass',
    status: 'auto',
  },
  {
    id: 'a4',
    vendor: 'Cursor Labs',
    initials: 'CL',
    kind: 'Software',
    amount: '$1,980.00',
    meta: 'Receipt missing · assigned to you',
    status: 'pending',
  },
]

const ACTIVITY = [
  { who: 'Maya Chen', action: 'approved a vendor payment', amount: '$4,200', time: '12s', tone: 'amber' },
  { who: 'Engine', action: 'matched 148 transactions to ledger', amount: null, time: '1m', tone: 'ink' },
  { who: 'Jordan Ruiz', action: 'updated the travel policy rule', amount: null, time: '8m', tone: 'ink' },
  { who: 'Engine', action: 'flagged 3 duplicate invoices', amount: null, time: '14m', tone: 'warn' },
] as const

const NAV_ITEMS = [
  { label: 'Overview', icon: LayoutGrid, active: true, badge: null },
  { label: 'Reconciliation', icon: RefreshCw, active: false, badge: '12' },
  { label: 'Approvals', icon: CircleCheck, active: false, badge: '3' },
  { label: 'Cards', icon: CreditCard, active: false, badge: null },
  { label: 'Reports', icon: ChartNoAxesColumn, active: false, badge: null },
  { label: 'Team', icon: Users, active: false, badge: null },
] as const

const STATUS_STYLES: Record<ApprovalStatus, { label: string; className: string }> = {
  pending: { label: 'Needs approval', className: 'border-amber-brand/30 bg-amber-brand/[0.07] text-[#9A5709]' },
  approved: { label: 'Approved', className: 'border-[#2F6B4F]/25 bg-[#2F6B4F]/[0.08] text-[#2F6B4F]' },
  declined: { label: 'Declined', className: 'border-line bg-cream-100 text-ink-muted' },
  auto: { label: 'Auto-approved', className: 'border-line bg-cream-100 text-ink-muted' },
}

export function ProductDashboard() {
  const [period, setPeriod] = useState<Period>('30D')
  const [approvals, setApprovals] = useState<Approval[]>(INITIAL_APPROVALS)
  const [hover, setHover] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const chartRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const series = SERIES[period]
  const chart = useMemo(() => buildChart(series.inflow, series.outflow), [series])
  const pendingCount = approvals.filter((item) => item.status === 'pending').length

  const flash = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(null), 2600)
  }

  const decide = (id: string, status: 'approved' | 'declined') => {
    setApprovals((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    )
    const row = approvals.find((item) => item.id === id)
    flash(
      status === 'approved'
        ? `${row?.vendor ?? 'Payment'} approved · pushed to ledger`
        : `${row?.vendor ?? 'Payment'} declined · requester notified`,
    )
  }

  const handleChartMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width) return
    const ratio = (event.clientX - rect.left) / rect.width
    const index = Math.round(ratio * (series.inflow.length - 1))
    setHover(Math.min(Math.max(index, 0), series.inflow.length - 1))
  }

  const hoverIndex = hover ?? null
  const hoverX = hoverIndex === null ? 0 : (hoverIndex / (series.inflow.length - 1)) * 100
  const hoverValue = hoverIndex === null ? 0 : series.inflow[hoverIndex]

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-white shadow-dash">
      {/* ---------- Window chrome ---------- */}
      <div className="flex items-center gap-3 border-b border-line/80 bg-cream-50/80 px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E4DFD3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E4DFD3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E4DFD3]" />
        </div>
        <div className="mx-auto flex max-w-[220px] flex-1 items-center justify-center gap-1.5 rounded-md border border-line/70 bg-white px-2 py-1 sm:max-w-[280px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2F6B4F]" />
          <span className="truncate font-mono text-[9.5px] text-ink-muted">
            app.kinetix.io/overview
          </span>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="rounded border border-line/70 px-1.5 py-0.5 font-mono text-[9px] text-ink-muted/80">
            ⌘K
          </span>
        </div>
      </div>

      <div className="flex">
        {/* ---------- Sidebar (desktop) ---------- */}
        <aside className="hidden w-[186px] shrink-0 flex-col border-r border-line/80 bg-cream-50/40 p-3 lg:flex">
          <div className="flex items-center gap-2 rounded-lg border border-line/70 bg-white px-2 py-1.5">
            <span className="grid h-5 w-5 place-items-center rounded bg-ink text-[9px] font-bold text-cream">
              N
            </span>
            <span className="truncate text-[11px] font-semibold text-ink">Northwind Labs</span>
            <ChevronDown className="ml-auto h-3 w-3 text-ink-muted/60" />
          </div>

          <p className="mt-4 px-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink-muted/60">
            Workspace
          </p>
          <nav className="mt-1.5 space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className={cn(
                  'flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium',
                  item.active
                    ? 'bg-ink text-cream'
                    : 'text-ink-muted transition-colors hover:bg-ink/[0.04] hover:text-ink',
                )}
              >
                <item.icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                <span className="truncate">{item.label}</span>
                {item.badge && (
                  <span
                    className={cn(
                      'ml-auto rounded px-1 font-mono text-[9px]',
                      item.active ? 'bg-white/15 text-cream' : 'bg-ink/[0.06] text-ink-muted',
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-6 space-y-2">
            <div className="rounded-lg border border-line/80 bg-white p-2.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-amber-brand" />
                <p className="text-[10px] font-semibold text-ink">Close is 4 days ahead</p>
              </div>
              <p className="mt-1 text-[9.5px] leading-relaxed text-ink-muted">
                All accounts reconciled through Dec 12.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium text-ink-muted">
              <Settings2 className="h-3.5 w-3.5" />
              Settings
            </div>
          </div>
        </aside>

        {/* ---------- Main ---------- */}
        <div className="min-w-0 flex-1">
          {/* App top bar */}
          <div className="flex items-center gap-2 border-b border-line/80 px-3 py-2.5 sm:px-4">
            <div className="hidden items-center gap-1.5 text-[10.5px] text-ink-muted sm:flex">
              <span>Finance</span>
              <ChevronRight className="h-3 w-3 text-ink-muted/50" />
              <span className="font-semibold text-ink">Overview</span>
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-line/70 bg-cream-50 px-2 py-1.5 sm:ml-3 sm:max-w-[190px]">
              <Search className="h-3 w-3 shrink-0 text-ink-muted/60" />
              <span className="truncate text-[10px] text-ink-muted/70">Search transactions</span>
            </div>
            <button
              type="button"
              aria-label="Notifications"
              className="relative grid h-7 w-7 place-items-center rounded-md border border-line/70 bg-white text-ink-muted transition-colors hover:text-ink"
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-brand" />
            </button>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[9px] font-semibold text-cream">
              AK
            </span>
          </div>

          <div className="space-y-3 p-3 sm:space-y-4 sm:p-4">
            {/* Header + actions */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-ink sm:text-[16px]">
                  Cash overview
                </h3>
                <p className="mt-0.5 hidden text-[10.5px] text-ink-muted sm:block">
                  Live across 6 accounts · updated 4s ago
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => flash('Reconciliation run queued · 0 exceptions expected')}
                  className="hidden h-7 items-center gap-1 rounded-md border border-line bg-white px-2 text-[10px] font-semibold text-ink transition-colors hover:bg-cream-50 sm:inline-flex"
                >
                  <RefreshCw className="h-3 w-3" />
                  Reconcile
                </button>
                <button
                  type="button"
                  onClick={() => flash('New payment draft created')}
                  className="inline-flex h-7 items-center gap-1 rounded-md bg-ink px-2.5 text-[10px] font-semibold text-cream transition-colors hover:bg-[#26241F]"
                >
                  <Plus className="h-3 w-3" />
                  New payment
                </button>
              </div>
            </div>

            {/* KPI cards */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Cash on hand', value: '$4.82M', delta: '+6.2%', note: '6 accounts' },
                { label: 'Inflow MTD', value: '$1.94M', delta: '+12.1%', note: '142 invoices' },
                { label: 'Outflow MTD', value: '$1.16M', delta: '−3.4%', note: '89 payouts' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-line/80 bg-white p-2 sm:p-2.5"
                >
                  <p className="truncate font-mono text-[8px] uppercase tracking-[0.12em] text-ink-muted/80 sm:text-[8.5px]">
                    {kpi.label}
                  </p>
                  <p className="mt-1 font-mono text-[13px] font-semibold tracking-[-0.03em] text-ink sm:text-[17px] [font-variant-numeric:tabular-nums]">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[8.5px] sm:text-[9.5px]">
                    <span className="font-mono font-medium text-amber-brand">{kpi.delta}</span>
                    <span className="hidden truncate text-ink-muted/70 sm:inline">{kpi.note}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Chart + approvals */}
            <div className="grid items-start gap-3 xl:grid-cols-[1.55fr_1fr]">
              {/* Chart card */}
              <div className="min-w-0 rounded-lg border border-line/80 bg-white p-2.5 sm:p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink-muted/80">
                        Operating cashflow
                      </p>
                      <span className="flex items-center gap-1 rounded border border-[#2F6B4F]/20 bg-[#2F6B4F]/[0.06] px-1 py-px font-mono text-[8px] font-medium text-[#2F6B4F]">
                        <span className="h-1 w-1 animate-pulse-dot rounded-full bg-[#2F6B4F]" />
                        LIVE
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[15px] font-semibold tracking-[-0.03em] text-ink sm:text-[18px] [font-variant-numeric:tabular-nums]">
                      {series.total}
                      <span className="ml-1.5 align-middle font-sans text-[8.5px] font-medium uppercase tracking-[0.1em] text-ink-muted/70">
                        net inflow
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="flex rounded-md border border-line bg-cream-50 p-0.5">
                      {(['7D', '30D', '90D'] as Period[]).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPeriod(option)}
                          aria-pressed={period === option}
                          className={cn(
                            'rounded px-1.5 py-0.5 font-mono text-[8.5px] font-medium transition-colors',
                            period === option
                              ? 'bg-ink text-cream'
                              : 'text-ink-muted hover:text-ink',
                          )}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      aria-label="Export chart"
                      onClick={() => flash('CSV export queued for the finance folder')}
                      className="grid h-6 w-6 place-items-center rounded-md border border-line text-ink-muted transition-colors hover:text-ink"
                    >
                      <Download className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <div
                  ref={chartRef}
                  className="relative mt-2 h-[116px] w-full touch-none sm:h-[156px]"
                  onPointerMove={handleChartMove}
                  onPointerLeave={() => setHover(null)}
                >
                  {/* y-axis guide labels */}
                  <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-full flex-col justify-between py-0.5">
                    {[1, 0.66, 0.33, 0].map((tick) => (
                      <div key={tick} className="flex items-center gap-1.5">
                        <span className="w-8 shrink-0 text-right font-mono text-[7.5px] text-ink-muted/55 [font-variant-numeric:tabular-nums]">
                          {formatAxisTick(series.axisMax * tick)}
                        </span>
                        <span className="h-px flex-1 bg-line/50" />
                      </div>
                    ))}
                  </div>

                  <svg
                    viewBox="0 0 640 180"
                    preserveAspectRatio="none"
                    className="relative z-[1] h-full w-full overflow-visible pl-9"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="kx-inflow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D97706" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d={chart.area} fill="url(#kx-inflow)" />
                    <path
                      d={chart.outflowLine}
                      fill="none"
                      stroke="#C9C2B4"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={chart.line}
                      fill="none"
                      stroke="#111111"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* endpoint marker tracks the final data point */}
                  <span
                    className="pointer-events-none absolute z-[2] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-amber-brand shadow"
                    style={{
                      left: `calc(2rem + (100% - 2rem) * ${chart.last.xPct / 100})`,
                      top: `${(chart.last.yPct / 100) * 100}%`,
                    }}
                    aria-hidden="true"
                  />

                  {/* hover guide */}
                  {hoverIndex !== null && (
                    <>
                      <div
                        className="pointer-events-none absolute inset-y-0 z-[2] w-px bg-ink/20"
                        style={{ left: `calc(2.25rem + (100% - 2.25rem) * ${hoverX / 100})` }}
                      />
                      <div
                        className="pointer-events-none absolute z-[3] -translate-y-1/2 rounded-md border border-line bg-white px-1.5 py-1 shadow-card"
                        style={{
                          left: `calc(2.25rem + (100% - 2.25rem) * ${hoverX / 100})`,
                          top: '18%',
                        }}
                      >
                        <p className="whitespace-nowrap font-mono text-[8px] text-ink-muted">
                          {series.labels[
                            Math.round((hoverIndex / (series.inflow.length - 1)) * (series.labels.length - 1))
                          ] ?? ''}
                        </p>
                        <p className="whitespace-nowrap font-mono text-[9.5px] font-semibold text-ink">
                          ${hoverValue}k in
                        </p>
                      </div>
                    </>
                  )}

                </div>

                {/* x-axis labels */}
                <div className="mt-1.5 flex items-center justify-between pl-9">
                  {series.labels.map((label, index) => (
                    <span
                      key={`${label}-${index}`}
                      className={cn(
                        'font-mono text-[7.5px] text-ink-muted/60',
                        index !== 0 && index !== series.labels.length - 1 && 'hidden sm:inline',
                      )}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-2 flex items-center gap-3 border-t border-line/70 pt-2">
                  <span className="flex items-center gap-1 font-mono text-[8px] text-ink-muted">
                    <span className="h-0.5 w-3 rounded-full bg-ink" />
                    Inflow
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[8px] text-ink-muted">
                    <span className="h-0.5 w-3 rounded-full border-t border-dashed border-[#A8A090]" />
                    Outflow
                  </span>
                  <span className="ml-auto flex items-center gap-1 font-mono text-[8px] text-ink-muted">
                    <TrendingUp className="h-2.5 w-2.5 text-amber-brand" />
                    {series.delta} vs prior period
                  </span>
                </div>

                {/* Account-level breakdown fills the column and earns its space */}
                <div className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-line/70 pt-2.5">
                  {[
                    { label: 'Operating', value: '$1.42M', delta: '+9.4%', outflow: false },
                    { label: 'Reserve', value: '$388k', delta: '+1.1%', outflow: false },
                    { label: 'Payroll', value: '−$132k', delta: '−2.0%', outflow: true },
                  ].map(({ label, value, delta, outflow }) => (
                    <div key={label}>
                      <p className="truncate font-mono text-[7.5px] uppercase tracking-[0.1em] text-ink-muted/60">
                        {label}
                      </p>
                      <p
                        className={cn(
                          'mt-0.5 font-mono text-[10px] font-semibold [font-variant-numeric:tabular-nums]',
                          outflow ? 'text-ink-muted' : 'text-ink',
                        )}
                      >
                        {value}
                      </p>
                      <p className="font-mono text-[7.5px] text-ink-muted/60">{delta}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Approval queue */}
              <div className="min-w-0 rounded-lg border border-line/80 bg-white">
                <div className="flex items-center justify-between border-b border-line/70 px-2.5 py-2 sm:px-3">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[11px] font-semibold text-ink">Approval queue</p>
                    <span
                      aria-live="polite"
                      className="rounded border border-amber-brand/25 bg-amber-brand/[0.08] px-1 font-mono text-[8.5px] font-medium text-[#9A5709]"
                    >
                      {pendingCount} pending
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => flash(`${pendingCount} approvals routed to policy owners`)}
                    className="hidden text-[9px] font-semibold text-ink-muted transition-colors hover:text-ink sm:block"
                  >
                    View all
                  </button>
                </div>

                <ul className="divide-y divide-line/70">
                  <AnimatePresence initial={false}>
                    {approvals.map((item) => {
                      const status = STATUS_STYLES[item.status]
                      const actionable = item.status === 'pending'
                      return (
                        <motion.li
                          key={item.id}
                          layout={!reduceMotion}
                          initial={false}
                          exit={reduceMotion ? undefined : { opacity: 0, x: 12 }}
                          className="px-2.5 py-2 sm:px-3"
                        >
                          <div className="flex items-start gap-2">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line bg-cream-50 font-mono text-[8px] font-semibold text-ink-muted">
                              {item.initials}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline gap-1.5">
                                <p className="truncate text-[10.5px] font-semibold text-ink">
                                  {item.vendor}
                                </p>
                                <p className="ml-auto shrink-0 font-mono text-[10px] font-semibold text-ink [font-variant-numeric:tabular-nums]">
                                  {item.amount}
                                </p>
                              </div>
                              <div className="mt-0.5 flex items-center gap-1.5">
                                <p className="truncate text-[9px] text-ink-muted">{item.kind}</p>
                                <span
                                  className={cn(
                                    'ml-auto shrink-0 rounded border px-1 py-px font-mono text-[7.5px] font-medium',
                                    status.className,
                                  )}
                                >
                                  {status.label}
                                </span>
                              </div>
                              <p className="mt-0.5 hidden truncate text-[8.5px] leading-relaxed text-ink-muted/70 sm:block">
                                {item.meta}
                              </p>

                              {actionable ? (
                                <div className="mt-1.5 flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => decide(item.id, 'approved')}
                                    className="inline-flex h-[22px] items-center gap-1 rounded border border-ink bg-ink px-1.5 text-[8.5px] font-semibold text-cream transition-colors hover:bg-[#26241F]"
                                  >
                                    <Check className="h-2.5 w-2.5" />
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => decide(item.id, 'declined')}
                                    className="inline-flex h-[22px] items-center gap-1 rounded border border-line bg-white px-1.5 text-[8.5px] font-semibold text-ink-muted transition-colors hover:text-ink"
                                  >
                                    <X className="h-2.5 w-2.5" />
                                    Decline
                                  </button>
                                </div>
                              ) : (
                                <p className="mt-1 flex items-center gap-1 font-mono text-[8px] text-ink-muted/70">
                                  <CircleCheck className="h-2.5 w-2.5" />
                                  {item.status === 'auto' ? 'Cleared by policy' : 'Decision recorded'}
                                </p>
                              )}
                            </div>
                          </div>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>

                <div className="flex items-center justify-between border-t border-line/70 px-2.5 py-1.5 sm:px-3">
                  <p className="font-mono text-[8px] text-ink-muted/70">
                    Avg decision · 41 min
                  </p>
                  <button
                    type="button"
                    onClick={() => flash('Policy editor opened for spend controls')}
                    className="flex items-center gap-0.5 font-mono text-[8px] font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    Policy
                    <ChevronRight className="h-2.5 w-2.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Activity ticker */}
            <div className="rounded-lg border border-line/80 bg-cream-50/60 px-2.5 py-2 sm:px-3">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-amber-brand" />
                <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Live team activity
                </p>
                <p className="ml-auto hidden font-mono text-[8px] text-ink-muted/60 sm:block">
                  today · 214 events
                </p>
              </div>
              <ul className="mt-1.5 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                {ACTIVITY.map((event) => (
                  <li key={`${event.who}-${event.time}`} className="flex min-w-0 items-center gap-1.5">
                    <span
                      className={cn(
                        'h-1 w-1 shrink-0 rounded-full',
                        event.tone === 'amber'
                          ? 'bg-amber-brand'
                          : event.tone === 'warn'
                            ? 'bg-[#B94A32]'
                            : 'bg-ink/40',
                      )}
                    />
                    <p className="truncate text-[9px] text-ink-muted">
                      <span className="font-semibold text-ink">{event.who}</span> {event.action}
                      {event.amount ? <span className="font-mono"> {event.amount}</span> : null}
                    </p>
                    <span className="ml-auto shrink-0 font-mono text-[8px] text-ink-muted/50">
                      {event.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* In-dashboard toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className="pointer-events-none absolute inset-x-3 bottom-3 z-20 mx-auto flex max-w-sm items-center gap-2 rounded-lg border border-ink/10 bg-ink px-3 py-2 text-[10.5px] font-medium text-cream shadow-lift sm:inset-x-auto sm:right-4"
          >
            <Check className="h-3.5 w-3.5 shrink-0 text-amber-brand" />
            <span className="min-w-0 truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
