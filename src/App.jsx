import { useState } from 'react'
import { MessageSquare, Phone } from 'lucide-react'
import { COMPANY_INFO } from './data/siteData'
import { SolarParticlesCanvas } from './components/ReactivePrimitives'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import EngineeringGrid from './components/EngineeringGrid'
import CompleteSystemSpecs from './components/CompleteSystemSpecs'
import SolarEstimator from './components/SolarEstimator'
import InstallationGallery from './components/InstallationGallery'
import CompanyProfile from './components/CompanyProfile'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  const [preselectedPlan, setPreselectedPlan] = useState(null)

  const handleSelectPlan = (capacity, monthlyBill, estimatedKw) => {
    setPreselectedPlan({
      capacity,
      note: `Estimated from calculator: ~${estimatedKw} kW rooftop system for monthly bill ₹${monthlyBill.toLocaleString('en-IN')}.`,
    })
  }

  return (
    <>
      <SolarParticlesCanvas />
      <Navbar />
      <main>
        <Hero />
        <EngineeringGrid />
        <CompleteSystemSpecs />
        <SolarEstimator onSelectPlan={handleSelectPlan} />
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
            `Hello ${COMPANY_INFO.companyName}, I want details for a rooftop solar installation.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar-btn wa-btn"
        >
          <MessageSquare size={16} />
          WhatsApp Quote
        </a>
      </div>
    </>
  )
}
