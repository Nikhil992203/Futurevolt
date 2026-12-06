import { useEffect, useState } from 'react'
import { Award, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import BrandLogo from './BrandLogo'
import GoogleTranslateButton, { GoogleTranslateMount } from './GoogleTranslateButton'

export default function Navbar() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('model3d')

  const navItems = [
    { id: 'model3d', label: t.nav.model3d },
    { id: 'estimator', label: t.nav.estimator },
    { id: 'solutions', label: t.nav.solutions },
    { id: 'components', label: t.nav.specs },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ]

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
    const sectionIds = ['model3d', 'estimator', 'solutions', 'components', 'gallery', 'about', 'contact']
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
              <span className="top-subsidy-tag">{t.hero.subsidyTag}</span>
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
            {navItems.map((item) => (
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
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={handleLinkClick}>
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${COMPANY_INFO.contact}`}
            className="btn btn-solar btn-sm"
            onClick={handleLinkClick}
          >
            <Phone size={15} />
            {t.hero.ctaCall} {COMPANY_INFO.contactDisplay}
          </a>
        </div>
      </header>
    </>
  )
}
