import { ArrowRight, Award, Leaf, Phone } from 'lucide-react'
import { COMPANY_INFO, HERO_MEDIA, HERO_STATS } from '../data/siteData'

export default function Hero() {
  return (
    <section id="top" className="hero-scenic">
      <img src={HERO_MEDIA.background} alt={HERO_MEDIA.alt} className="hero-bg-img" />
      <div className="hero-scenic-overlay" aria-hidden="true" />

      <div className="container hero-inner">
        <div>
          <div className="hero-govt-banner">
            <div className="hero-emblem-frame">
              <img
                src={COMPANY_INFO.emblem}
                alt="Satyameva Jayate Emblem"
                className="hero-emblem-img"
              />
            </div>
            <div className="hero-govt-copy">
              <span className="hero-subsidy-pill">
                {COMPANY_INFO.subsidyTitle} • PM Surya Ghar Yojana Assistance
              </span>
              <div className="eyebrow-govt">
                <Award size={15} color="#082016" />
                <span>{COMPANY_INFO.credentials}</span>
              </div>
            </div>
          </div>

          <div className="hero-top-badges">
            <div className="eyebrow-nature">
              <Leaf size={14} color="#fbbf24" />
              <span>{COMPANY_INFO.officeName}, Chaitanywadi, Malkapur (443101)</span>
            </div>
          </div>

          <h1 className="hero-title">
            Power Your Home With <span className="accent-gold">Pure Sunshine</span> &amp; Precision Solar
          </h1>

          <p className="hero-desc">
            {COMPANY_INFO.companyName} — a {COMPANY_INFO.credentialsShort} — delivers clean,
            nature-aligned rooftop solar and electrical infrastructure across Buldhana &amp;
            Maharashtra, engineered with Tier-1 solar panels, ACDB + DCDB inverter protection,
            anti-rust GI structures, copper earthing rods, grip clamps, and solid cement blocks.
          </p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-solar">
              Book Free Rooftop Survey
              <ArrowRight size={17} />
            </a>
            <a href={`tel:${COMPANY_INFO.contact}`} className="btn btn-glass">
              <Phone size={16} />
              Call {COMPANY_INFO.contact}
            </a>
          </div>

          <div className="hero-stats-row">
            {HERO_STATS.map((stat) => (
              <div key={stat.value} className="hero-stat-pill">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-glass-card">
          <div className="hero-glass-photo">
            <img
              src={HERO_MEDIA.rooftopShowcase}
              alt="Elevated residential rooftop solar panels mounted on concrete cement blocks"
            />
          </div>
          <div className="hero-glass-footer">
            <div>
              <small>Home Upside Solar Fitting</small>
              <strong>Cement Blocks + Grip Clamps + Anti-Rust Coat</strong>
            </div>
            <span className="badge-pill-solar">PIN {COMPANY_INFO.pinCode}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
