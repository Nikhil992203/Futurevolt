import { useState } from 'react'
import {
  Award,
  BatteryCharging,
  Cable,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Cpu,
  Layers,
  PlugZap,
  ShieldCheck,
  SunMedium,
  Wrench,
} from 'lucide-react'
import {
  BRAND_PARTNERS,
  COMPLETE_SYSTEM_SPECS,
  SYSTEM_SPEC_CATEGORIES,
} from '../data/siteData'

const SPEC_ICON_MAP = {
  'solar-panels': SunMedium,
  'solar-inverter': Cpu,
  'gi-structure': Layers,
  'acdb-dcdb': ShieldCheck,
  cables: Cable,
  'earthing-lightning': ShieldCheck,
  'mounting-accessories': Wrench,
  'connectors-accessories': PlugZap,
  'battery-backup': BatteryCharging,
  'testing-commissioning': ClipboardCheck,
}

export default function CompleteSystemSpecs() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedIds, setExpandedIds] = useState(() =>
    new Set(['solar-panels', 'solar-inverter', 'acdb-dcdb', 'earthing-lightning'])
  )

  const filteredSpecs =
    activeCategory === 'all'
      ? COMPLETE_SYSTEM_SPECS
      : COMPLETE_SYSTEM_SPECS.filter((item) => item.category === activeCategory)

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const expandAll = () => {
    setExpandedIds(new Set(filteredSpecs.map((item) => item.id)))
  }

  const collapseAll = () => {
    setExpandedIds(new Set())
  }

  return (
    <section id="components" className="section section-sunlit-ivory">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Award size={14} />
            10-Point Engineering Standard
          </span>
          <h2 className="section-title">Complete Solar System Installation</h2>
          <p className="section-subtitle">
            At Future Volt Enterprises, we use quality components and reliable installation
            materials to ensure the safety, durability and performance of every solar project.
          </p>
        </div>

        {/* Trusted Brand Partners Ribbon */}
        <div className="partners-panel">
          <div className="partners-group">
            <span className="partners-label">Tier-1 Solar Panel Brands</span>
            <div className="partners-pills">
              {BRAND_PARTNERS.panels.map((brand) => (
                <span key={brand} className="partner-chip panel-chip">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="partners-divider" aria-hidden="true" />

          <div className="partners-group">
            <span className="partners-label">Trusted Inverter Partners</span>
            <div className="partners-pills">
              {BRAND_PARTNERS.inverters.map((brand) => (
                <span key={brand} className="partner-chip inverter-chip">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Expand/Collapse Controls */}
        <div className="specs-toolbar">
          <div className="specs-tabs" role="tablist" aria-label="Filter solar system components">
            {SYSTEM_SPEC_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`spec-tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="specs-bulk-actions">
            <button type="button" className="bulk-link-btn" onClick={expandAll}>
              Expand All
            </button>
            <span>/</span>
            <button type="button" className="bulk-link-btn" onClick={collapseAll}>
              Compact
            </button>
          </div>
        </div>

        {/* 10-Point Interactive System Cards */}
        <div className="specs-grid">
          {filteredSpecs.map((spec) => {
            const Icon = SPEC_ICON_MAP[spec.id] || SunMedium
            const isOpen = expandedIds.has(spec.id) || activeCategory !== 'all'

            return (
              <article
                key={spec.id}
                className={`spec-card ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="spec-card-header"
                  aria-expanded={isOpen}
                  onClick={() => toggleExpand(spec.id)}
                >
                  <div className="spec-header-left">
                    <span className="spec-num-badge">{spec.number}</span>
                    <div className="spec-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div className="spec-title-wrap">
                      <h3>{spec.title}</h3>
                      <p>{spec.subtitle}</p>
                    </div>
                  </div>
                  <span className={`spec-chevron ${isOpen ? 'rotated' : ''}`} aria-hidden="true">
                    <ChevronDown size={19} />
                  </span>
                </button>

                <div className="spec-brands-row">
                  {spec.brands.map((tag) => (
                    <span key={tag} className="spec-mini-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {isOpen && (
                  <ul className="spec-detail-list">
                    {spec.items.map((line) => (
                      <li key={line}>
                        <CheckCircle2 size={16} color="#059669" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
