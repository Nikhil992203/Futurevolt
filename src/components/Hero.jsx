import { ArrowRight, CheckCircle2, Phone, ShieldCheck, Sun } from 'lucide-react'
import { COMPANY_INFO, HERO_MEDIA } from '../data/siteData'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">
            <Sun size={15} />
            {COMPANY_INFO.businessType} • {COMPANY_INFO.location}
          </div>

          <h1 className="hero-title">
            Precision Home Rooftop <span>Solar &amp; Electrical</span> Engineering
          </h1>

          <p className="hero-desc">
            {COMPANY_INFO.companyName} delivers complete residential and commercial solar
            installations—built with premium solar panels, ACDB + DCDB inverter protection,
            anti-rust painted structures, copper earthing rods, grip clamps, and solid
            cement block foundations.
          </p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Book Free Rooftop Survey
              <ArrowRight size={17} />
            </a>
            <a href={`tel:${COMPANY_INFO.contact}`} className="btn btn-outline">
              <Phone size={16} />
              Call {COMPANY_INFO.contact}
            </a>
          </div>

          <div className="hero-trust-strip">
            <div className="trust-item">
              <ShieldCheck size={18} color="#004e9a" />
              <div>
                <strong>ACDB + DCDB</strong>
                <span>Full inverter safety</span>
              </div>
            </div>
            <div className="trust-item">
              <CheckCircle2 size={18} color="#004e9a" />
              <div>
                <strong>Anti-Rust Coat</strong>
                <span>Monsoon-ready frame</span>
              </div>
            </div>
            <div className="trust-item">
              <CheckCircle2 size={18} color="#004e9a" />
              <div>
                <strong>Grip &amp; Cement Base</strong>
                <span>Firm rooftop fitting</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img src={HERO_MEDIA.image} alt={HERO_MEDIA.alt} />
            <div className="hero-floating-badge">
              <div>
                <small>Home Upside Rooftop Fitting</small>
                <strong>Cement Block Anchors + Aluminum Grip Clamps</strong>
              </div>
              <span className="badge-pill-solar">PIN {COMPANY_INFO.pinCode}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
