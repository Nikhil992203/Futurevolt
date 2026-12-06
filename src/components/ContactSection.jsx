import { useState } from 'react'
import { Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    capacity: '3 kW Residential Rooftop',
    notes: '',
  })

  const buildMessage = () => {
    return [
      `Hello ${COMPANY_INFO.companyName},`,
      `Name: ${formData.name || 'Customer'}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `System Requirement: ${formData.capacity}`,
      `Details: ${formData.notes || 'Please contact me for a rooftop solar site visit.'}`,
    ].join('\n')
  }

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(buildMessage())
    window.open(`https://wa.me/91${COMPANY_INFO.contact}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleEmailClick = () => {
    const subject = encodeURIComponent(`Solar Site Survey Inquiry - ${formData.capacity}`)
    const body = encodeURIComponent(buildMessage())
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section section-white">
      <div className="container">
        <div className="contact-box">
          <div className="contact-copy">
            <h2>Ready for Clean Solar Power on Your Roof?</h2>
            <p>
              Talk directly with {COMPANY_INFO.companyName} for residential or commercial solar
              quotes, electrical contracting, ACDB + DCDB setup, earthing, and sturdy cement
              block installations.
            </p>

            <div className="contact-quick-list">
              <div className="contact-quick-item">
                <Phone size={18} color="#f59e0b" />
                <a href={`tel:${COMPANY_INFO.contact}`}>{COMPANY_INFO.contactDisplay}</a>
              </div>
              <div className="contact-quick-item">
                <Mail size={18} color="#f59e0b" />
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </div>
              <div className="contact-quick-item">
                <MapPin size={18} color="#f59e0b" />
                <span>
                  {COMPANY_INFO.location} - {COMPANY_INFO.pinCode}
                </span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleWhatsAppSubmit}>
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
              <label htmlFor="system-capacity">Preferred System Size</label>
              <select
                id="system-capacity"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              >
                <option value="2 kW Residential Rooftop">2 kW Residential Rooftop</option>
                <option value="3 kW Residential Rooftop">3 kW Residential Rooftop</option>
                <option value="5 kW Home / Villa System">5 kW Home / Villa System</option>
                <option value="10 kW+ Commercial / Industrial">10 kW+ Commercial / Industrial</option>
                <option value="Electrical Contracting / ACDB-DCDB / Earthing">
                  Electrical Contracting / ACDB-DCDB / Earthing
                </option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="customer-notes">Rooftop / Location Notes</label>
              <textarea
                id="customer-notes"
                rows={3}
                placeholder="Area in Malkapur / Buldhana, monthly bill, or concrete terrace details..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <MessageSquare size={16} />
                Send via WhatsApp
              </button>
              <button type="button" className="btn btn-outline" onClick={handleEmailClick}>
                <Send size={15} />
                Send via Email
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
