import { useState } from 'react'
import { Award, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <>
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

      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand-link" aria-label={COMPANY_INFO.companyName}>
            <img
              src={COMPANY_INFO.logo}
              alt={COMPANY_INFO.companyName}
              className="brand-logo"
            />
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#solutions">Solutions</a>
            <a href="#components">10-Point Specs</a>
            <a href="#estimator">Savings</a>
            <a href="#gallery">Gallery</a>
            <a href="#about">Company Info</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a href={`tel:${COMPANY_INFO.contact}`} className="btn btn-primary btn-sm">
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

        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          <a href="#solutions" onClick={handleLinkClick}>Solutions &amp; Protection</a>
          <a href="#components" onClick={handleLinkClick}>Complete 10-Point Specs</a>
          <a href="#estimator" onClick={handleLinkClick}>Solar Savings Calculator</a>
          <a href="#gallery" onClick={handleLinkClick}>Rooftop Solar Fittings</a>
          <a href="#about" onClick={handleLinkClick}>Company Information</a>
          <a href="#contact" onClick={handleLinkClick}>Request Survey</a>
          <a
            href={`tel:${COMPANY_INFO.contact}`}
            className="btn btn-primary btn-sm"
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
