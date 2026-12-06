import {
  Anchor,
  Check,
  Cpu,
  Lock,
  Paintbrush,
  ShieldAlert,
  SunMedium,
} from 'lucide-react'
import { ENGINEERING_FEATURES } from '../data/siteData'
import { RevealBlock, TiltGlassCard } from './ReactivePrimitives'

const ICON_MAP = {
  panels: SunMedium,
  'acdb-dcdb': Cpu,
  antirust: Paintbrush,
  earthing: ShieldAlert,
  clamps: Lock,
  'cement-blocks': Anchor,
}

export default function EngineeringGrid() {
  return (
    <section id="solutions" className="section section-nature-mint">
      <div className="container">
        <RevealBlock className="section-header">
          <span className="section-kicker">Complete Solar Craftsmanship</span>
          <h2 className="section-title">
            Strong Rooftop Grip, Electrical Safety &amp; Zero Rust
          </h2>
        </RevealBlock>

        <div className="features-grid">
          {ENGINEERING_FEATURES.map((item, idx) => {
            const Icon = ICON_MAP[item.id] || SunMedium
            return (
              <RevealBlock key={item.id} delay={idx * 70}>
                <TiltGlassCard
                  as="article"
                  className="feature-card"
                  maxTilt={8}
                  wave
                  waveDelay={idx * 0.55}
                >
                  <div className="feature-top">
                    <div className="feature-icon" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <span className="feature-badge">{item.badge}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <ul className="feature-list">
                    {item.highlights.map((point) => (
                      <li key={point}>
                        <Check size={15} color="#34d399" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </TiltGlassCard>
              </RevealBlock>
            )
          })}
        </div>
      </div>
    </section>
  )
}
