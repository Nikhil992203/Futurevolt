import { useEffect, useRef, useState } from 'react'
import {
  FileText,
  Image as ImageIcon,
  Mail,
  MapPin,
  MessageSquare,
  Paperclip,
  Phone,
  Send,
  Share2,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'

const MAX_FILES = 10
const ACCEPTED_TYPES = '.pdf,.jpg,.jpeg,.png,.webp,.doc,.docx'

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function ContactSection({ preselectedPlan }) {
  const fileInputRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    capacity: '3 kW Residential Rooftop',
    notes: '',
  })
  const [files, setFiles] = useState([])
  const [isDragging, setIsDragging] = useState(false)
  const [uploadNotice, setUploadNotice] = useState('')

  useEffect(() => {
    if (!preselectedPlan) return
    setFormData((prev) => ({
      ...prev,
      capacity: preselectedPlan.capacity,
      notes: preselectedPlan.note,
    }))
  }, [preselectedPlan])

  const addFiles = (incomingList) => {
    const incoming = Array.from(incomingList || [])
    if (!incoming.length) return

    setFiles((prev) => {
      const existingKeys = new Set(prev.map((f) => `${f.name}-${f.size}-${f.lastModified}`))
      const uniqueNew = incoming.filter(
        (f) => !existingKeys.has(`${f.name}-${f.size}-${f.lastModified}`)
      )

      const remainingSlots = MAX_FILES - prev.length
      if (remainingSlots <= 0) {
        setUploadNotice(`Maximum ${MAX_FILES} documents already attached. Remove one to add another.`)
        return prev
      }

      if (uniqueNew.length > remainingSlots) {
        setUploadNotice(
          `Added ${remainingSlots} document(s). Maximum limit is ${MAX_FILES} documents at a time.`
        )
        return [...prev, ...uniqueNew.slice(0, remainingSlots)]
      }

      setUploadNotice(
        uniqueNew.length
          ? `${prev.length + uniqueNew.length} of ${MAX_FILES} documents ready to send.`
          : 'Selected file(s) are already in your attachment list.'
      )
      return [...prev, ...uniqueNew]
    })
  }

  const removeFile = (indexToRemove) => {
    setFiles((prev) => {
      const next = prev.filter((_, idx) => idx !== indexToRemove)
      setUploadNotice(
        next.length
          ? `${next.length} of ${MAX_FILES} documents ready.`
          : ''
      )
      return next
    })
  }

  const clearAllFiles = () => {
    setFiles([])
    setUploadNotice('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const buildMessage = () => {
    const lines = [
      `Hello ${COMPANY_INFO.companyName},`,
      `Name: ${formData.name || 'Customer'}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `System Requirement: ${formData.capacity}`,
      `Details: ${formData.notes || 'Please contact me for a rooftop solar site visit.'}`,
    ]

    if (files.length > 0) {
      lines.push('', `Attached Documents (${files.length}/${MAX_FILES}):`)
      files.forEach((file, idx) => {
        lines.push(`${idx + 1}. ${file.name} (${formatBytes(file.size)})`)
      })
    }

    return lines.join('\n')
  }

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(buildMessage())
    window.open(
      `https://wa.me/91${COMPANY_INFO.contact}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    )
    if (files.length > 0) {
      setUploadNotice(
        `WhatsApp opened with your ${files.length} document name(s). Please tap the attach (📎) icon in WhatsApp to send the actual files, or use "Share Files Directly" on mobile.`
      )
    }
  }

  const handleGmailClick = () => {
    const subject = encodeURIComponent(`Solar Site Survey Inquiry - ${formData.capacity}`)
    const body = encodeURIComponent(buildMessage())
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      COMPANY_INFO.email
    )}&su=${subject}&body=${body}`

    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    if (files.length > 0) {
      setUploadNotice(
        `Gmail compose opened to ${COMPANY_INFO.email} with your ${files.length} document checklist. Attach your selected files in Gmail before hitting Send.`
      )
    }
  }

  const handleDirectFileShare = async () => {
    if (!files.length) return

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files })
    ) {
      try {
        await navigator.share({
          title: `Solar Documents - ${formData.name || COMPANY_INFO.companyName}`,
          text: buildMessage(),
          files,
        })
        setUploadNotice(`Shared ${files.length} document(s) successfully!`)
      } catch (err) {
        if (err && err.name !== 'AbortError') {
          setUploadNotice(
            'Could not open native file share here. Use "Send via WhatsApp" or "Open in Gmail" and attach the files directly.'
          )
        }
      }
    } else {
      setUploadNotice(
        'Direct file sharing is supported on mobile browsers (Android/iOS) and compatible desktop browsers. Please click "Send via WhatsApp" or "Open in Gmail" and attach your files inside the opened window.'
      )
    }
  }

  const totalSize = files.reduce((sum, f) => sum + f.size, 0)

  return (
    <section id="contact" className="section section-sunlit-ivory">
      <div className="container">
        <div className="contact-box">
          <div className="contact-copy">
            <h2>Ready for Clean Solar Power on Your Roof?</h2>
            <p>
              Talk directly with {COMPANY_INFO.companyName} for residential or commercial solar
              quotes, electrical contracting, ACDB + DCDB setup, earthing, and sturdy cement
              block installations. Attach up to 10 documents (electricity bill, rooftop photos,
              layout, or ID) to share via WhatsApp or Gmail.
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
                rows={2}
                placeholder="Area in Malkapur / Buldhana, monthly bill, or concrete terrace details..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            {/* Multi-Document Uploader (Up to 10 Documents) */}
            <div className="form-field">
              <div className="upload-label-row">
                <label htmlFor="solar-doc-upload">
                  <Paperclip size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  Upload Documents (Up to {MAX_FILES} files)
                </label>
                <span className="upload-counter">
                  {files.length} / {MAX_FILES} attached
                  {totalSize > 0 ? ` • ${formatBytes(totalSize)}` : ''}
                </span>
              </div>

              <div
                className={`upload-dropzone ${isDragging ? 'is-dragging' : ''}`}
                role="button"
                tabIndex={0}
                aria-label="Upload up to 10 documents for WhatsApp or Gmail"
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    fileInputRef.current?.click()
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault()
                  setIsDragging(true)
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setIsDragging(false)
                  addFiles(e.dataTransfer.files)
                }}
              >
                <input
                  ref={fileInputRef}
                  id="solar-doc-upload"
                  type="file"
                  multiple
                  accept={ACCEPTED_TYPES}
                  className="sr-only-input"
                  onChange={(e) => {
                    addFiles(e.target.files)
                    e.target.value = ''
                  }}
                />
                <UploadCloud size={24} color="#059669" />
                <div className="upload-drop-text">
                  <strong>Tap or drop up to 10 documents</strong>
                  <span>Electricity bill, rooftop photos, PDF, JPG, PNG, DOC</span>
                </div>
              </div>

              {files.length > 0 && (
                <div className="uploaded-files-wrap">
                  <div className="uploaded-files-header">
                    <span>Selected Files ({files.length})</span>
                    <button
                      type="button"
                      className="clear-files-btn"
                      onClick={clearAllFiles}
                    >
                      <Trash2 size={13} />
                      Clear All
                    </button>
                  </div>

                  <ul className="uploaded-files-list">
                    {files.map((file, idx) => {
                      const isImage = file.type.startsWith('image/')
                      return (
                        <li
                          key={`${file.name}-${file.size}-${file.lastModified}`}
                          className="uploaded-file-item"
                        >
                          <div className="uploaded-file-meta">
                            {isImage ? (
                              <ImageIcon size={15} color="#0052b4" />
                            ) : (
                              <FileText size={15} color="#059669" />
                            )}
                            <span className="uploaded-file-name" title={file.name}>
                              {idx + 1}. {file.name}
                            </span>
                            <small className="uploaded-file-size">{formatBytes(file.size)}</small>
                          </div>
                          <button
                            type="button"
                            className="remove-file-btn"
                            aria-label={`Remove ${file.name}`}
                            onClick={() => removeFile(idx)}
                          >
                            <X size={14} />
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {uploadNotice && (
                <div className="upload-notice" role="status">
                  {uploadNotice}
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <MessageSquare size={16} />
                Send via WhatsApp
              </button>
              <button type="button" className="btn btn-outline" onClick={handleGmailClick}>
                <Send size={15} />
                Open in Gmail
              </button>
              {files.length > 0 && (
                <button
                  type="button"
                  className="btn btn-solar"
                  onClick={handleDirectFileShare}
                >
                  <Share2 size={15} />
                  Share {files.length} File{files.length > 1 ? 's' : ''} Directly
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
