import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react'
import { COMMITMENT_TEXT, COMPANY_INFO } from '../data/siteData'
import { RevealBlock, TiltGlassCard } from './ReactivePrimitives'

export default function CommitmentBanner() {
  return (
    <section className="section section-nature-mint commitment-section">
      <div className="container">
        <RevealBlock>
          <TiltGlassCard className="commitment-card" maxTilt={4} wave waveDelay={0.2}>
            <div className="commitment-badge-row">
              <span className="section-kicker">
                <ShieldCheck size={14} />
                Our Commitment
              </span>
              <span className="commitment-motto-pill">
                <Sparkles size={14} />
                {COMPANY_INFO.tagline}
              </span>
            </div>

            <h2 className="commitment-heading">
              Quality Materials. Certified Protection. Long-Lasting Solar Performance.
            </h2>
            <p className="commitment-copy">{COMMITMENT_TEXT}</p>

            <div className="commitment-footer-row">
              <div className="commitment-brand-sign">
                <Leaf size={18} color="#fbbf24" />
                <div>
                  <strong>{COMPANY_INFO.companyName.toUpperCase()}</strong>
                  <span>{COMPANY_INFO.tagline}</span>
                </div>
              </div>

              <a href="#contact" className="btn btn-solar">
                Start Your Solar Project
                <ArrowRight size={17} />
              </a>
            </div>
          </TiltGlassCard>
        </RevealBlock>
      </div>
    </section>
  )
}
