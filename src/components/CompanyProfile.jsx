import { useState } from 'react'
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react'
import { COMPANY_INFO, PROCESS_STEPS } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { RevealBlock, TiltGlassCard } from './ReactivePrimitives'

export default function CompanyProfile() {
  const { t } = useLanguage()
  const [copiedKey, setCopiedKey] = useState(null)

  const handleCopy = (key, value) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1800)
    }).catch(() => {})
  }

  return (
    <section id="about" className="section section-nature-mint">
      <div className="container">
        <RevealBlock className="section-header">
          <span className="section-kicker">{t.about.kicker}</span>
          <h2 className="section-title">{t.about.title}</h2>
        </RevealBlock>

        <div className="company-grid">
          <RevealBlock delay={60}>
            <TiltGlassCard className="details-card" maxTilt={4}>
              <div className="details-card-header">
                <h3>{COMPANY_INFO.companyName}</h3>
                <span>PIN {COMPANY_INFO.pinCode}</span>
              </div>
              <table className="details-table">
                <tbody>
                  <tr>
                    <th>{t.about.credentials}</th>
                    <td>{COMPANY_INFO.credentials}</td>
                  </tr>
                  <tr>
                    <th>{t.about.subsidy}</th>
                    <td>{COMPANY_INFO.subsidyDetail}</td>
                  </tr>
                  <tr>
                    <th>{t.about.office}</th>
                    <td>{COMPANY_INFO.addressLine}</td>
                  </tr>
                  <tr>
                    <th>{t.about.contact}</th>
                    <td>
                      <a href={`tel:${COMPANY_INFO.contact}`}>{COMPANY_INFO.contact}</a>
                      <button
                        type="button"
                        className="copy-inline-btn"
                        onClick={() => handleCopy('phone', COMPANY_INFO.contact)}
                      >
                        {copiedKey === 'phone' ? <Check size={12} /> : <Copy size={12} />}
                        {copiedKey === 'phone' ? t.about.copied : t.about.copy}
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <th>{t.about.email}</th>
                    <td>
                      <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                      <button
                        type="button"
                        className="copy-inline-btn"
                        onClick={() => handleCopy('email', COMPANY_INFO.email)}
                      >
                        {copiedKey === 'email' ? <Check size={12} /> : <Copy size={12} />}
                        {copiedKey === 'email' ? t.about.copied : t.about.copy}
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <th>{t.about.linkedin}</th>
                    <td>
                      <a
                        href={COMPANY_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {COMPANY_INFO.linkedinLabel}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="map-cta-bar">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={15} color="#34d399" />
                  OFFICE HOUSE, Chaitanywadi
                </span>
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  {t.about.maps}
                  <ExternalLink size={14} />
                </a>
              </div>
            </TiltGlassCard>
          </RevealBlock>

          <div className="process-stack">
            {PROCESS_STEPS.map((step, idx) => (
              <RevealBlock key={step.step} delay={idx * 80}>
                <TiltGlassCard
                  className="process-card"
                  maxTilt={6}
                  wave
                  waveDelay={idx * 0.5}
                >
                  <div className="process-num">{step.step}</div>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                </TiltGlassCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
