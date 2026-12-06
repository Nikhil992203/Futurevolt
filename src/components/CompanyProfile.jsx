import { ExternalLink, MapPin } from 'lucide-react'
import { COMPANY_INFO, PROCESS_STEPS } from '../data/siteData'

export default function CompanyProfile() {
  return (
    <section id="about" className="section section-nature-mint">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Company Profile &amp; Office</span>
          <h2 className="section-title">
            Trusted Electrical &amp; Solar Partner at Chaitanywadi, Malkapur
          </h2>
          <p className="section-subtitle">
            Official business credentials and our clean 3-step installation workflow from
            terrace survey to safe, green power generation.
          </p>
        </div>

        <div className="company-grid">
          <div className="details-card">
            <div className="details-card-header">
              <h3>Official Company Details</h3>
              <span>PIN {COMPANY_INFO.pinCode}</span>
            </div>
            <table className="details-table">
              <tbody>
                <tr>
                  <th>Company Name</th>
                  <td>{COMPANY_INFO.companyName}</td>
                </tr>
                <tr>
                  <th>Credentials</th>
                  <td>{COMPANY_INFO.credentials}</td>
                </tr>
                <tr>
                  <th>Subsidy Scheme</th>
                  <td>{COMPANY_INFO.subsidyDetail}</td>
                </tr>
                <tr>
                  <th>Business Type</th>
                  <td>{COMPANY_INFO.businessType}</td>
                </tr>
                <tr>
                  <th>Office Location</th>
                  <td>{COMPANY_INFO.addressLine}</td>
                </tr>
                <tr>
                  <th>District / State</th>
                  <td>Malkapur, DIST: Buldhana, Maharashtra</td>
                </tr>
                <tr>
                  <th>PIN Code</th>
                  <td>{COMPANY_INFO.pinCode}</td>
                </tr>
                <tr>
                  <th>Contact</th>
                  <td>
                    <a href={`tel:${COMPANY_INFO.contact}`}>{COMPANY_INFO.contact}</a>
                  </td>
                </tr>
                <tr>
                  <th>Email</th>
                  <td>
                    <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                  </td>
                </tr>
                <tr>
                  <th>LinkedIn</th>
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
                <MapPin size={15} color="#059669" />
                Visit us at OFFICE HOUSE, Chaitanywadi
              </span>
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                Open in Google Maps
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="process-stack">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="process-card">
                <div className="process-num">{step.step}</div>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
