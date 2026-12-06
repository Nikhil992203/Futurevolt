import { useState } from 'react'
import { ArrowRight, Award, Phone, Sun } from 'lucide-react'
import { COMPANY_INFO, HERO_MEDIA, HERO_STATS } from '../data/siteData'
import { AnimatedNumber, TiltGlassCard, WaveImage3D } from './ReactivePrimitives'

export default function Hero() {
  const [sunHours, setSunHours] = useState(82)

  const liveWatts = Math.round(3000 * (sunHours / 100) * 0.94)
  const dailyUnits = Number(((liveWatts / 1000) * 4.9).toFixed(1))

  return (
    <section id="top" className="hero-scenic">
      <video
        className="hero-bg-video"
        src={HERO_MEDIA.heroVideo}
        poster={HERO_MEDIA.background}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label={HERO_MEDIA.alt}
      />
      <div className="hero-scenic-overlay" aria-hidden="true" />
      <div className="hero-grid-mesh" aria-hidden="true" />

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
                {COMPANY_INFO.subsidyTitle} • PM Surya Ghar Yojana
              </span>
              <div className="eyebrow-govt">
                <Award size={15} color="#082016" />
                <span>{COMPANY_INFO.credentials}</span>
              </div>
            </div>
          </div>

          <h1 className="hero-title">
            Power Your Home With <span className="accent-gold">Pure Sunshine</span> &amp; Precision Solar
          </h1>

          <p className="hero-desc">
            {COMPANY_INFO.companyName} ({COMPANY_INFO.credentialsShort}, Malkapur) delivers
            Tier-1 rooftop solar, ACDB + DCDB safety, anti-rust GI structures, copper earthing,
            and solid cement-block installations across Maharashtra.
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
            {HERO_STATS.map((stat, idx) => (
              <TiltGlassCard
                key={stat.value}
                className="hero-stat-pill"
                maxTilt={11}
                wave
                waveDelay={idx * 0.45}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </TiltGlassCard>
            ))}
          </div>
        </div>

        <TiltGlassCard className="hero-glass-card" maxTilt={8} wave waveDelay={0.3}>
          <WaveImage3D
            src={HERO_MEDIA.rooftopShowcase}
            alt="Elevated residential rooftop solar panels mounted on concrete cement blocks"
            className="hero-glass-photo"
          />

          <div className="hero-telemetry-bar">
            <div className="telemetry-top">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Sun size={14} color="#fbbf24" />
                Live 3 kW Output ({sunHours}% Sun)
              </span>
              <span className="telemetry-value">
                <AnimatedNumber value={liveWatts} /> W • {dailyUnits} kWh/day
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              value={sunHours}
              aria-label="Simulate sunlight intensity percentage"
              onChange={(e) => setSunHours(Number(e.target.value))}
              className="sun-slider"
            />
          </div>

          <div className="hero-glass-footer">
            <div>
              <small>Home Rooftop Fitting</small>
              <strong>Cement Blocks + Grip Clamps + Anti-Rust</strong>
            </div>
            <span className="badge-pill-solar">PIN {COMPANY_INFO.pinCode}</span>
          </div>
        </TiltGlassCard>
      </div>
    </section>
  )
}
