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
    <section id="solutions" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">What We Deliver</span>
          <h2 className="section-title">
            Built for Strong Rooftop Grip, Electrical Safety &amp; Zero Rust
          </h2>
          <p className="section-subtitle">
            Every Future Volt Enterprises installation combines quality electrical contracting
            with rock-solid mechanical rooftop fitting designed for Indian weather.
          </p>
        </div>

        <div className="features-grid">
          {ENGINEERING_FEATURES.map((item) => {
            const Icon = ICON_MAP[item.id] || SunMedium
            return (
              <article key={item.id} className="feature-card">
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
                      <Check size={15} color="#004e9a" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
