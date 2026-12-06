import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { RevealBlock, TiltGlassCard, WaveImage3D } from './ReactivePrimitives'

export default function InstallationGallery() {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(null)
  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  return (
    <section id="gallery" className="section section-sunlit-ivory">
      <div className="container">
        <RevealBlock className="section-header">
          <span className="section-kicker">{t.gallery.kicker}</span>
          <h2 className="section-title">{t.gallery.title}</h2>
        </RevealBlock>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 90}>
              <TiltGlassCard
                as="article"
                className="gallery-card"
                maxTilt={8}
                wave
                waveDelay={idx * 0.65}
              >
                <WaveImage3D
                  src={item.image}
                  alt={item.title}
                  className="gallery-thumb"
                  waveDelay={idx * 0.7}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveIndex(idx)
                    }
                  }}
                >
                  <span className="gallery-zoom-hint">
                    <Maximize2 size={12} />
                    Inspect 3D
                  </span>
                </WaveImage3D>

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
              </TiltGlassCard>
            </RevealBlock>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <img src={activeItem.image} alt={activeItem.title} className="lightbox-img" />
            <div className="lightbox-caption">
              <div>
                <h4>{activeItem.title}</h4>
                <p>{activeItem.description}</p>
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  aria-label="Next image"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-solar btn-sm"
                  onClick={() => setActiveIndex(null)}
                >
                  <X size={16} />
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
