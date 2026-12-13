export type NavLink = {
  label: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
]

/** Sections tracked for navbar active state. */
export const NAV_SECTION_IDS = ['product', 'features', 'security', 'pricing']

export const SECONDARY_LINKS: NavLink[] = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
]

export const ROTATING_VALUES = [
  'Automated Bookkeeping',
  'Real-Time Cashflow',
  'Zero-Click Approvals',
] as const

export type Plan = {
  id: 'starter' | 'growth' | 'enterprise'
  name: string
  tagline: string
  monthly: number | null
  annual: number | null
  priceNote: string
  features: string[]
  cta: string
  ctaKind: 'trial' | 'sales'
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For lean teams getting the first books off spreadsheets.',
    monthly: 29,
    annual: 23.2,
    priceNote: 'per workspace / month',
    features: [
      'Up to 2,500 transactions / month',
      'One bank feed and one ledger',
      'Automated reconciliation',
      'Approval workflows for 3 roles',
      'CSV and PDF audit exports',
      'Email support, next business day',
    ],
    cta: 'Start Free Trial',
    ctaKind: 'trial',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For finance teams closing several entities every month.',
    monthly: 79,
    annual: 63.2,
    priceNote: 'per workspace / month',
    features: [
      'Up to 25,000 transactions / month',
      'Unlimited banks, cards, and ledgers',
      'Spend controls with live policy checks',
      'Multi-entity consolidation and FX',
      'API, webhooks, and 40+ integrations',
      'Priority support with a 4-hour SLA',
      'Immutable trails with SHA-256 anchoring',
    ],
    cta: 'Start Free Trial',
    ctaKind: 'trial',
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For finance orgs with controllers, auditors, and policy committees.',
    monthly: null,
    annual: null,
    priceNote: 'annual contract, custom volume',
    features: [
      'Unlimited transactions and entities',
      'Custom approval and accrual logic',
      'SSO / SAML, SCIM, and role mapping',
      'Dedicated workspace and success manager',
      'Custom data residency and retention',
      'SOC 2 report, DPA, and security review',
    ],
    cta: 'Talk to Sales',
    ctaKind: 'sales',
  },
]

export type FaqItem = {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How long does setup actually take?',
    answer:
      'Most teams connect a bank, a ledger, and their card program in under 30 minutes. Historical matching runs in the background and is usually complete within a day, depending on transaction volume.',
  },
  {
    question: 'Does Kinetix replace our ERP?',
    answer:
      'No. Kinetix sits on top of NetSuite, QuickBooks, Xero, and Sage Intacct — they stay the system of record. We handle the reconciliation, policy checks, and approval chasing that currently happen in spreadsheets around them.',
  },
  {
    question: 'What happens when the engine cannot match a transaction?',
    answer:
      'It surfaces an exception with a confidence score and the reason it failed: duplicate reference, missing receipt, FX mismatch. Anything below your threshold routes to a named person. Nothing posts silently.',
  },
  {
    question: 'Can Kinetix approve spend without a human?',
    answer:
      'Only inside limits you set. Zero-click approvals cover recurring, pre-approved vendors under your threshold. New vendors, overages, and unusual patterns always require an approver.',
  },
  {
    question: 'Where does our data live, and do you train on it?',
    answer:
      'Data is encrypted with AES-256 at rest and TLS 1.3 in transit, isolated per workspace, and stored in the region you choose: US, EU, or APAC. We do not train models on customer data, and we hold zero-retention agreements with every model provider.',
  },
  {
    question: 'What happens after the 14-day trial?',
    answer:
      'You choose a plan or the workspace pauses. No card is required to start and nothing is charged automatically. Either way, your ledger data stays exportable for 30 days.',
  },
]

export type WorkflowStep = {
  index: string
  title: string
  body: string
  meta: string
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    index: '01',
    title: 'Connect the stack you already have',
    body:
      'Link your bank, ledger, card program, and AP inbox. Setup takes about half an hour, and there is no migration project waiting on the other side of it.',
    meta: '40+ native integrations',
  },
  {
    index: '02',
    title: 'Encode your finance policy once',
    body:
      'Set approval thresholds, vendor rules, receipt requirements, and close checklists. Every transaction after that is tested against the same policy, automatically.',
    meta: 'Rules run on every event',
  },
  {
    index: '03',
    title: 'Review exceptions, not spreadsheets',
    body:
      'Reconciliation, routing, and accruals run continuously. Your team opens the exceptions queue in the morning and closes the month without a fire drill.',
    meta: 'Median close: 3.2 days',
  },
]

export const TRUSTED_COMPANIES = ['Linear', 'Stripe', 'Vercel', 'Notion', 'Figma'] as const

export type SecurityControl = {
  label: string
  value: string
}

export const SECURITY_CONTROLS: SecurityControl[] = [
  { label: 'Uptime SLA', value: '99.95% trailing 12 months' },
  { label: 'Encryption', value: 'AES-256 at rest · TLS 1.3' },
  { label: 'Data residency', value: 'US · EU · APAC' },
  { label: 'Access control', value: 'SSO / SAML + SCIM' },
  { label: 'Independent audits', value: 'SOC 2 Type II, annually' },
  { label: 'Backups', value: 'Point-in-time, 35 days' },
]

export type FooterColumn = {
  title: string
  links: NavLink[]
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '#product' },
      { label: 'Features', href: '#features' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Integrations', href: '#features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Customers', href: '#product' },
      { label: 'Careers', href: 'mailto:careers@kinetix.io?subject=Careers%20at%20Kinetix' },
      { label: 'Press', href: 'mailto:press@kinetix.io?subject=Press%20inquiry' },
      { label: 'Contact', href: 'mailto:hello@kinetix.io' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Security', href: '#security' },
      { label: 'Docs', href: '#how-it-works' },
      { label: 'API reference', href: '#how-it-works' },
      { label: 'Help center', href: 'mailto:support@kinetix.io' },
      { label: 'System status', href: '#status' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: 'mailto:privacy@kinetix.io?subject=Privacy%20request' },
      { label: 'Terms', href: 'mailto:legal@kinetix.io?subject=Terms%20of%20service' },
      { label: 'DPA', href: 'mailto:legal@kinetix.io?subject=Request%20a%20DPA' },
      {
        label: 'Subprocessors',
        href: 'mailto:security@kinetix.io?subject=Subprocessor%20list',
      },
    ],
  },
]
