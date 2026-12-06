import { useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/siteData'

export default function InstallationGallery() {
  const [activeItem, setActiveItem] = useState(null)

  return (
    <section id="gallery" className="section section-sunlit-ivory">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Workmanship Showcase</span>
          <h2 className="section-title">Home Upside Solar Fittings &amp; Control Setup</h2>
          <p className="section-subtitle">
            Inspect how we fit rooftop arrays on cement foundation blocks, secure panels with
            aluminum grip clamps, protect frames with anti-rust paint, and wire ACDB + DCDB
            inverters with proper earthing.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <article key={item.id} className="gallery-card">
              <div
                className="gallery-thumb"
                role="button"
                tabIndex={0}
                onClick={() => setActiveItem(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveItem(item)
                  }
                }}
              >
                <img src={item.image} alt={item.title} />
                <span className="gallery-zoom-hint">
                  <Maximize2 size={12} />
                  Inspect
                </span>
              </div>

              <div className="gallery-body">
                <span className="gallery-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="spec-pills">
                  {item.specs.map((spec) => (
                    <span key={spec} className="spec-pill">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <img src={activeItem.image} alt={activeItem.title} className="lightbox-img" />
            <div className="lightbox-caption">
              <div>
                <h4>{activeItem.title}</h4>
                <p>{activeItem.description}</p>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setActiveItem(null)}
              >
                <X size={16} />
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
