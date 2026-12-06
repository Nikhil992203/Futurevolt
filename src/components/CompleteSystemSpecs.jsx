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
import { RevealBlock, TiltGlassCard } from './ReactivePrimitives'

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
  const [expandedIds, setExpandedIds] = useState(() => new Set())

  const filteredSpecs =
    activeCategory === 'all'
      ? COMPLETE_SYSTEM_SPECS
      : COMPLETE_SYSTEM_SPECS.filter((item) => item.category === activeCategory)

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId)
    if (catId !== 'all') {
      const catItems = COMPLETE_SYSTEM_SPECS.filter((item) => item.category === catId)
      setExpandedIds((prev) => {
        const next = new Set(prev)
        catItems.forEach((item) => next.add(item.id))
        return next
      })
    }
  }

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const expandAll = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      filteredSpecs.forEach((item) => next.add(item.id))
      return next
    })
  }

  const collapseAll = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      filteredSpecs.forEach((item) => next.delete(item.id))
      return next
    })
  }

  return (
    <section id="components" className="section section-sunlit-ivory">
      <div className="container">
        <RevealBlock className="section-header">
          <span className="section-kicker">
            <Award size={14} />
            10-Point Standard
          </span>
          <h2 className="section-title">Complete Solar System Installation</h2>
          <p className="section-subtitle">
            Tap any component below to inspect certified Tier-1 brands, safety boxes, and
            mounting standards.
          </p>
        </RevealBlock>

        {/* Trusted Brand Partners Ribbon */}
        <RevealBlock delay={60}>
          <TiltGlassCard className="partners-panel" maxTilt={4}>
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
          </TiltGlassCard>
        </RevealBlock>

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
                onClick={() => handleCategoryChange(cat.id)}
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

        {/* 10-Point Compact Interactive Dropdown Cards */}
        <div className="specs-grid">
          {filteredSpecs.map((spec) => {
            const Icon = SPEC_ICON_MAP[spec.id] || SunMedium
            const isOpen = expandedIds.has(spec.id)

            return (
              <article
                key={spec.id}
                id={`spec-card-${spec.id}`}
                className={`spec-card ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="spec-card-header"
                  aria-expanded={isOpen}
                  aria-controls={`spec-panel-${spec.id}`}
                  onClick={() => toggleExpand(spec.id)}
                >
                  <div className="spec-header-left">
                    <span className="spec-num-badge">{spec.number}</span>
                    <div className="spec-icon-box" aria-hidden="true">
                      <Icon size={19} />
                    </div>
                    <div className="spec-title-wrap">
                      <h3>{spec.title}</h3>
                      <p>{spec.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className={`spec-chevron-pill ${isOpen ? 'rotated' : ''}`}
                    aria-hidden="true"
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                <div
                  id={`spec-panel-${spec.id}`}
                  className={`spec-collapse-wrap ${isOpen ? 'open' : ''}`}
                  aria-hidden={!isOpen}
                >
                  <div className="spec-collapse-inner">
                    <div className="spec-brands-row">
                      {spec.brands.map((tag) => (
                        <span key={tag} className="spec-mini-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <ul className="spec-detail-list">
                      {spec.items.map((line) => (
                        <li key={line}>
                          <CheckCircle2 size={16} color="#34d399" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
