import { useState } from 'react'
import { ArrowRight, Award, Phone, Sun } from 'lucide-react'
import { COMPANY_INFO, HERO_MEDIA, HERO_STATS } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { AnimatedNumber, TiltGlassCard, WaveImage3D } from './ReactivePrimitives'

export default function Hero() {
  const { t } = useLanguage()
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
              <span className="hero-subsidy-pill">{t.hero.subsidyBanner}</span>
              <div className="eyebrow-govt">
                <Award size={15} color="#082016" />
                <span>{COMPANY_INFO.credentials}</span>
              </div>
            </div>
          </div>

          <h1 className="hero-title">
            {t.hero.titleStart}{' '}
            <span className="accent-gold">{t.hero.titleGold}</span>{' '}
            {t.hero.titleEnd}
          </h1>

          <p className="hero-desc">{t.hero.desc}</p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-solar">
              {t.hero.ctaBook}
              <ArrowRight size={17} />
            </a>
            <a href={`tel:${COMPANY_INFO.contact}`} className="btn btn-glass">
              <Phone size={16} />
              {t.hero.ctaCall} {COMPANY_INFO.contact}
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
                {t.hero.liveSim} ({sunHours}% {t.hero.sunWord})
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
              <small>{t.hero.footerSmall}</small>
              <strong>{t.hero.footerStrong}</strong>
            </div>
            <span className="badge-pill-solar">PIN {COMPANY_INFO.pinCode}</span>
          </div>
        </TiltGlassCard>
      </div>
    </section>
  )
}
