import { useEffect, useState } from 'react'
import { Award, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'
import BrandLogo from './BrandLogo'
import GoogleTranslateButton, { GoogleTranslateMount } from './GoogleTranslateButton'

const NAV_ITEMS = [
  { id: 'solutions', label: 'Solutions' },
  { id: 'components', label: '10-Point Specs' },
  { id: 'estimator', label: 'Savings' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'Company Info' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('solutions')

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActiveSection(id)
          }
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <>
      <GoogleTranslateMount />
      <div className="top-strip">
        <div className="container top-strip-inner">
          <div className="top-strip-left">
            <span className="top-emblem-badge">
              <img
                src={COMPANY_INFO.emblem}
                alt="Satyameva Jayate National Emblem"
                className="top-emblem-img"
              />
            </span>
            <div className="top-credential-text">
              <span className="top-subsidy-tag">{COMPANY_INFO.subsidyTitle}</span>
              <span className="top-credential-pill">
                <Award size={13} color="#fbbf24" />
                <span>{COMPANY_INFO.credentials}</span>
              </span>
            </div>
          </div>

          <div className="top-strip-links">
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="top-strip-item top-address-link"
            >
              <MapPin size={14} color="#fbbf24" />
              <span>Chaitanywadi, Malkapur (443101)</span>
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="top-strip-item top-email-link">
              <Mail size={14} color="#fbbf24" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <a href={`tel:${COMPANY_INFO.contact}`} className="top-strip-item top-phone-link">
              <Phone size={14} color="#fbbf24" />
              <span>{COMPANY_INFO.contactDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#top" className="brand-link" aria-label={COMPANY_INFO.companyName}>
            <BrandLogo className="brand-logo" />
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-right-controls">
            <GoogleTranslateButton />

            <div className="nav-actions">
              <a href={`tel:${COMPANY_INFO.contact}`} className="btn btn-solar btn-sm">
                <Phone size={15} />
                {COMPANY_INFO.contactDisplay}
              </a>
            </div>

            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className="scroll-energy-track" aria-hidden="true">
          <div
            className="scroll-energy-bar"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          <a href="#solutions" onClick={handleLinkClick}>Solutions &amp; Protection</a>
          <a href="#components" onClick={handleLinkClick}>Complete 10-Point Specs</a>
          <a href="#estimator" onClick={handleLinkClick}>Solar Savings Calculator</a>
          <a href="#gallery" onClick={handleLinkClick}>Rooftop Solar Fittings</a>
          <a href="#about" onClick={handleLinkClick}>Company Information</a>
          <a href="#contact" onClick={handleLinkClick}>Request Survey</a>
          <a
            href={`tel:${COMPANY_INFO.contact}`}
            className="btn btn-solar btn-sm"
            onClick={handleLinkClick}
          >
            <Phone size={15} />
            Call {COMPANY_INFO.contactDisplay}
          </a>
        </div>
      </header>
    </>
  )
}
