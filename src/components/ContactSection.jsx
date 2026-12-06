import { useEffect, useRef, useState } from 'react'
import {
  CalendarCheck,
  FileText,
  Info,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Share2,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { COMPANY_INFO, SYSTEM_SIZE_OPTIONS } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { RevealBlock, TiltGlassCard } from './ReactivePrimitives'

export default function ContactSection({ preselectedPlan }) {
  const { t } = useLanguage()
  const fileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    capacity: '3 kW Residential Rooftop',
    slot: t.contact.slots[0],
    notes: '',
  })
  const [billFile, setBillFile] = useState(null)
  const [billPreviewUrl, setBillPreviewUrl] = useState(null)

  useEffect(() => {
    if (!preselectedPlan) return
    setFormData((prev) => ({
      ...prev,
      capacity: preselectedPlan.capacity,
      notes: preselectedPlan.note,
    }))
  }, [preselectedPlan])

  useEffect(() => {
    return () => {
      if (billPreviewUrl) URL.revokeObjectURL(billPreviewUrl)
    }
  }, [billPreviewUrl])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (billPreviewUrl) URL.revokeObjectURL(billPreviewUrl)
    setBillFile(file)
    if (file.type.startsWith('image/')) {
      setBillPreviewUrl(URL.createObjectURL(file))
    } else {
      setBillPreviewUrl(null)
    }
  }

  const removeBillFile = () => {
    if (billPreviewUrl) URL.revokeObjectURL(billPreviewUrl)
    setBillFile(null)
    setBillPreviewUrl(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const buildMessage = () => {
    return [
      `Hello ${COMPANY_INFO.companyName},`,
      `Name: ${formData.name.trim() || 'Customer'}`,
      `Phone: ${formData.phone.trim() || 'Not provided'}`,
      `System Requirement: ${formData.capacity}`,
      `Preferred Survey Day: ${formData.slot}`,
      billFile ? `Electricity Bill Attached: ${billFile.name}` : null,
      `Rooftop / Location: ${formData.notes.trim() || 'Please contact me for a free rooftop solar site visit.'}`,
    ]
      .filter(Boolean)
      .join('\n')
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

  const canNativeShareBill =
    typeof navigator !== 'undefined' &&
    billFile &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [billFile] })

  const handleNativeShare = async () => {
    if (!canNativeShareBill) return
    try {
      await navigator.share({
        title: `FutureVolt Quote Request — ${formData.capacity}`,
        text: buildMessage(),
        files: [billFile],
      })
    } catch {
      // User cancelled share sheet
    }
  }

  return (
    <section id="contact" className="section section-sunlit-ivory">
      <div className="container">
        <RevealBlock>
          <TiltGlassCard className="contact-box" maxTilt={3}>
            <div className="contact-copy">
              <h2>{t.contact.heading}</h2>
              <p>{t.contact.copy}</p>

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
              <h3>{t.contact.formTitle}</h3>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="customer-name">{t.contact.nameLabel}</label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    placeholder={t.contact.namePlaceholder}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="customer-phone">{t.contact.phoneLabel}</label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    placeholder={t.contact.phonePlaceholder}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="system-capacity">{t.contact.sizeLabel}</label>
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
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CalendarCheck size={14} color="#fbbf24" />
                  {t.contact.slotLabel}
                </label>
                <div className="survey-slot-pills">
                  {t.contact.slots.map((slotLabel) => (
                    <button
                      key={slotLabel}
                      type="button"
                      className={`slot-pill-btn ${formData.slot === slotLabel ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, slot: slotLabel })}
                    >
                      {slotLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Electricity Bill Upload */}
              <div className="form-field">
                <label htmlFor="bill-upload">{t.contact.billLabel}</label>
                {!billFile ? (
                  <label htmlFor="bill-upload" className="bill-upload-dropzone">
                    <UploadCloud size={20} color="#34d399" />
                    <span>{t.contact.billHint}</span>
                    <input
                      ref={fileInputRef}
                      id="bill-upload"
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="sr-only-input"
                    />
                  </label>
                ) : (
                  <div className="bill-attached-card">
                    {billPreviewUrl ? (
                      <img src={billPreviewUrl} alt="Attached electricity bill" className="bill-thumb" />
                    ) : (
                      <div className="bill-pdf-icon">
                        <FileText size={20} color="#fbbf24" />
                      </div>
                    )}
                    <div className="bill-file-meta">
                      <strong>{t.contact.billReady} {billFile.name}</strong>
                      <small>{t.contact.billWhatsappNote}</small>
                    </div>
                    <button
                      type="button"
                      className="bill-remove-btn"
                      aria-label="Remove attached bill"
                      onClick={removeBillFile}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="customer-notes">{t.contact.notesLabel}</label>
                <textarea
                  id="customer-notes"
                  rows={2}
                  placeholder={t.contact.notesPlaceholder}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <div className="submit-info-note">
                <Info size={16} color="#38bdf8" />
                <span>{t.contact.submitInfo}</span>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-solar btn-submit-full">
                  <MessageSquare size={16} />
                  {t.contact.submitBtn}
                </button>
                {canNativeShareBill && (
                  <button
                    type="button"
                    className="btn btn-outline btn-submit-full"
                    onClick={handleNativeShare}
                  >
                    <Share2 size={16} />
                    {t.contact.shareBtn}
                  </button>
                )}
              </div>
            </form>
          </TiltGlassCard>
        </RevealBlock>
      </div>
    </section>
  )
}
