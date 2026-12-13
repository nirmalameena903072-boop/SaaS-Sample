import { useCallback, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { LogoStrip } from './components/LogoStrip'
import { BentoFeatures } from './components/BentoFeatures'
import { ProductSection } from './components/ProductSection'
import { SecurityMetrics } from './components/SecurityMetrics'
import { Pricing } from './components/Pricing'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { ActionDialog } from './components/ActionDialog'
import type { DialogRequest } from './components/ActionDialog'

export default function App() {
  const [dialog, setDialog] = useState<DialogRequest | null>(null)

  const openTrial = useCallback(() => setDialog({ mode: 'trial' }), [])
  const openDemo = useCallback(() => setDialog({ mode: 'demo' }), [])
  const openSales = useCallback(() => setDialog({ mode: 'demo' }), [])
  const openPlanTrial = useCallback(
    (planName: string) => setDialog({ mode: 'trial', plan: planName }),
    [],
  )
  const closeDialog = useCallback(() => setDialog(null), [])

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[12px] focus:font-semibold focus:text-cream"
      >
        Skip to content
      </a>

      <Navbar onTrial={openTrial} />

      <main id="main">
        <Hero onTrial={openTrial} onDemo={openDemo} />
        <LogoStrip />
        <BentoFeatures />
        <ProductSection />
        <SecurityMetrics />
        <Pricing onSelectPlan={openPlanTrial} onTalkToSales={openSales} />
        <Faq />
        <FinalCta onTrial={openTrial} onDemo={openDemo} />
      </main>

      <Footer />
      <ActionDialog request={dialog} onClose={closeDialog} />
    </div>
  )
}
