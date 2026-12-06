import { BadgeCheck, FileCheck2, MapPin, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function TrustStrip() {
  const { t } = useLanguage()

  const items = [
    { icon: MapPin, title: t.trustStrip.survey, sub: t.trustStrip.surveySub },
    { icon: BadgeCheck, title: t.trustStrip.subsidy, sub: t.trustStrip.subsidySub },
    { icon: ShieldCheck, title: t.trustStrip.warranty, sub: t.trustStrip.warrantySub },
    { icon: FileCheck2, title: t.trustStrip.netMeter, sub: t.trustStrip.netMeterSub },
  ]

  return (
    <section className="trust-guarantee-strip" aria-label="FutureVolt customer guarantees">
      <div className="container trust-strip-grid">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.title} className="trust-strip-item">
              <div className="trust-strip-icon" aria-hidden="true">
                <Icon size={18} />
              </div>
              <div>
                <strong>{item.title}</strong>
                <span>{item.sub}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
