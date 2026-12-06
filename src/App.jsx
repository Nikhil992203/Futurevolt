import { lazy, Suspense, useEffect, useState } from 'react'
import { MessageSquare, Phone } from 'lucide-react'
import { COMPANY_INFO } from './data/siteData'
import { LanguageProvider } from './context/LanguageContext'
import { SolarParticlesCanvas } from './components/ReactivePrimitives'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import EngineeringGrid from './components/EngineeringGrid'
import CompleteSystemSpecs from './components/CompleteSystemSpecs'
import SolarEstimator from './components/SolarEstimator'
import InstallationGallery from './components/InstallationGallery'
import CompanyProfile from './components/CompanyProfile'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

const Solar3DViewer = lazy(() => import('./components/Solar3DViewer'))

export default function App() {
  const [preselectedPlan, setPreselectedPlan] = useState(null)

  useEffect(() => {
    const defaultTitle = document.title
    const onVisibility = () => {
      document.title = document.hidden
        ? '⚡ FutureVolt | Free Rooftop Solar Survey'
        : defaultTitle
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      document.title = defaultTitle
    }
  }, [])

  const handleSelectPlan = ({ capacity, monthlyBill, estimatedKw }) => {
    setPreselectedPlan({
      capacity,
      note: `Calculator: ~${estimatedKw} kW rooftop system for ₹${monthlyBill.toLocaleString('en-IN')}/mo bill.`,
    })
  }

  return (
    <LanguageProvider>
      <SolarParticlesCanvas />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Suspense fallback={<div style={{ minHeight: 420 }} />}>
          <Solar3DViewer />
        </Suspense>
        <SolarEstimator onSelectPlan={handleSelectPlan} />
        <EngineeringGrid />
        <CompleteSystemSpecs />
        <InstallationGallery />
        <CompanyProfile />
        <ContactSection preselectedPlan={preselectedPlan} />
      </main>
      <Footer />

      {/* Quick Mobile Sticky Bar */}
      <div className="mobile-sticky-bar" aria-label="Quick mobile contact actions">
        <a href={`tel:${COMPANY_INFO.contact}`} className="mobile-bar-btn call-btn">
          <Phone size={16} />
          Call {COMPANY_INFO.contact}
        </a>
        <a
          href={`https://wa.me/91${COMPANY_INFO.contact}?text=${encodeURIComponent(
            `Hello ${COMPANY_INFO.companyName}, I want a free rooftop solar survey & PM Surya Ghar subsidy quote.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar-btn wa-btn"
        >
          <MessageSquare size={16} />
          WhatsApp Quote
        </a>
      </div>
    </LanguageProvider>
  )
}
