import { useEffect, useState } from 'react'
import { Info, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import { COMPANY_INFO, SYSTEM_SIZE_OPTIONS } from '../data/siteData'
import { RevealBlock, TiltGlassCard } from './ReactivePrimitives'

export default function ContactSection({ preselectedPlan }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    capacity: '3 kW Residential Rooftop',
    notes: '',
  })

  useEffect(() => {
    if (!preselectedPlan) return
    setFormData((prev) => ({
      ...prev,
      capacity: preselectedPlan.capacity,
      notes: preselectedPlan.note,
    }))
  }, [preselectedPlan])

  const buildMessage = () => {
    return [
      `Hello ${COMPANY_INFO.companyName},`,
      `Name: ${formData.name.trim() || 'Customer'}`,
      `Phone: ${formData.phone.trim() || 'Not provided'}`,
      `System Requirement: ${formData.capacity}`,
      `Rooftop / Location: ${formData.notes.trim() || 'Please contact me for a rooftop solar site visit.'}`,
    ].join('\n')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const encodedText = encodeURIComponent(buildMessage())
    window.open(
      `https://wa.me/91${COMPANY_INFO.contact}?text=${encodedText}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section id="contact" className="section section-sunlit-ivory">
      <div className="container">
        <RevealBlock>
          <TiltGlassCard className="contact-box" maxTilt={3}>
            <div className="contact-copy">
              <h2>Ready for Clean Solar Power?</h2>
              <p>
                Contact {COMPANY_INFO.companyName} for rooftop solar quotes, ACDB + DCDB setups,
                earthing, and cement block installations.
              </p>

              <div className="contact-quick-list">
                <div className="contact-quick-item">
                  <Phone size={18} color="#fbbf24" />
                  <a href={`tel:${COMPANY_INFO.contact}`}>{COMPANY_INFO.contactDisplay}</a>
                </div>
                <div className="contact-quick-item">
                  <Mail size={18} color="#fbbf24" />
                  <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                </div>
                <div className="contact-quick-item">
                  <MapPin size={18} color="#fbbf24" />
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {COMPANY_INFO.addressLine}
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Request a Free Rooftop Survey</h3>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="customer-name">Your Name</label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="customer-phone">Mobile Number</label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    placeholder="10-digit number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="system-capacity">Preferred System Size (kW)</label>
                <select
                  id="system-capacity"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                >
                  {SYSTEM_SIZE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="customer-notes">Rooftop Location &amp; Notes</label>
                <textarea
                  id="customer-notes"
                  rows={3}
                  placeholder="Area in Malkapur / Buldhana, monthly bill, or concrete terrace details..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <div className="submit-info-note">
                <Info size={16} color="#38bdf8" />
                <span>
                  Click <strong>Submit</strong> to open WhatsApp and send your details &amp;
                  documents directly to FutureVolt (<strong>{COMPANY_INFO.contact}</strong>).
                </span>
              </div>

              {(formData.name.trim() || formData.phone.trim() || formData.notes.trim()) && (
                <div className="live-quote-preview" aria-live="polite">
                  {buildMessage()}
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn btn-solar btn-submit-full">
                  <MessageSquare size={16} />
                  Submit
                </button>
              </div>
            </form>
          </TiltGlassCard>
        </RevealBlock>
      </div>
    </section>
  )
}
