import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => setMenuOpen(false)

  return (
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
          <a href="#gallery">Solar Fittings</a>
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
  )
}
