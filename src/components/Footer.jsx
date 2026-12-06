import { Building2, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'
import BrandLogo from './BrandLogo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo-wrap">
              <BrandLogo className="footer-logo-svg" />
            </div>
            <p className="footer-brand-desc">
              {COMPANY_INFO.companyName} — {COMPANY_INFO.credentials}. Specializing in
              Tier-1 solar panels, ACDB + DCDB inverter setups, GI anti-rust structures,
              chemical earthing rods, grip clamps, and cement block mounting.
            </p>
            <p style={{ color: '#fbbf24', fontWeight: 700, fontSize: '0.92rem' }}>
              {COMPANY_INFO.companyName.toUpperCase()} — {COMPANY_INFO.tagline}
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#top">Home</a>
              </li>
              <li>
                <a href="#solutions">Solar Solutions &amp; Safety</a>
              </li>
              <li>
                <a href="#components">Complete 10-Point Specs</a>
              </li>
              <li>
                <a href="#estimator">Savings Calculator</a>
              </li>
              <li>
                <a href="#gallery">Rooftop Fittings Gallery</a>
              </li>
              <li>
                <a href="#about">Company Information</a>
              </li>
              <li>
                <a href="#contact">Request Free Survey</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Information</h4>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <Building2 size={17} />
                <div>
                  <strong>{COMPANY_INFO.companyName}</strong>
                  <div>{COMPANY_INFO.businessType}</div>
                </div>
              </li>
              <li className="footer-contact-item">
                <MapPin size={17} />
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {COMPANY_INFO.addressLine}
                </a>
              </li>
              <li className="footer-contact-item">
                <Phone size={17} />
                <a href={`tel:${COMPANY_INFO.contact}`}>
                  Contact: {COMPANY_INFO.contact}
                </a>
              </li>
              <li className="footer-contact-item">
                <Mail size={17} />
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </li>
              <li className="footer-contact-item">
                <Linkedin size={17} />
                <a
                  href={COMPANY_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn: {COMPANY_INFO.linkedinLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {COMPANY_INFO.companyName}. All rights reserved.
          </span>
          <span>
            OFFICE HOUSE, Chaitanywadi, Malkapur, DIST: Buldhana, Maharashtra (PIN {COMPANY_INFO.pinCode})
          </span>
        </div>
      </div>
    </footer>
  )
}
