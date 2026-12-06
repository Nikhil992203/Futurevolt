import { useState } from 'react'
import { ArrowRight, Leaf, Sun, TreePine } from 'lucide-react'
import { HERO_MEDIA, SYSTEM_SIZE_OPTIONS } from '../data/siteData'
import { AnimatedNumber, RevealBlock, TiltGlassCard } from './ReactivePrimitives'

const BILL_PRESETS = [2000, 3500, 5000, 8000, 12000]

export default function SolarEstimator({ onSelectPlan }) {
  const [monthlyBill, setMonthlyBill] = useState(3500)

  const rawKw = Math.max(1, Math.min(10.5, monthlyBill / 1150))
  const estimatedKw = Math.round(rawKw * 2) / 2
  const monthlyUnits = Math.round(estimatedKw * 125)
  const annualSavings = Math.round(estimatedKw * 125 * 12 * 8.5)
  const roofAreaSqFt = Math.round(estimatedKw * 90)
  const treesSaved = Math.round(estimatedKw * 18)
  const offsetPercent = Math.min(100, Math.round((estimatedKw / 10.5) * 100))

  const handleBookEstimate = () => {
    const matchedOption =
      SYSTEM_SIZE_OPTIONS.find((opt) => opt.startsWith(`${estimatedKw} kW`)) ||
      '3 kW Residential Rooftop'

    onSelectPlan(matchedOption, monthlyBill, estimatedKw)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="estimator" className="estimator-section">
      <video
        className="estimator-bg-video"
        src={HERO_MEDIA.estimatorVideo}
        poster={HERO_MEDIA.ecoBackdrop}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Aerial view of solar panels glowing in sunlight"
      />
      <div className="estimator-overlay" aria-hidden="true" />

      <div className="container estimator-grid">
        <RevealBlock className="estimator-copy">
          <div className="eyebrow-nature">
            <Sun size={15} color="#fbbf24" />
            Instant Solar Savings Estimator
          </div>
          <h2>Turn Sunlight Into Lower Bills &amp; Green Living</h2>
          <p>
            Slide to your monthly bill to estimate system size, annual savings, and roof space.
          </p>
          <div className="eco-badges">
            <span className="eco-badge-pill">
              <Leaf size={15} color="#34d399" />
              Zero Carbon Rooftop Power
            </span>
            <span className="eco-badge-pill">
              <TreePine size={15} color="#fbbf24" />
              <AnimatedNumber value={treesSaved} /> Trees Equivalent / Year
            </span>
          </div>
        </RevealBlock>

        <RevealBlock delay={100}>
          <TiltGlassCard className="estimator-card" maxTilt={7} wave waveDelay={0.35}>
            <div className="estimator-top">
              <h3>Monthly Electricity Bill</h3>
              <span className="bill-display">
                ₹<AnimatedNumber value={monthlyBill} />
              </span>
            </div>

            <input
              type="range"
              min="1500"
              max="15000"
              step="500"
              value={monthlyBill}
              aria-label="Monthly electricity bill in rupees"
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="bill-slider"
            />

            <div className="bill-presets">
              {BILL_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset-btn ${monthlyBill === preset ? 'active' : ''}`}
                  onClick={() => setMonthlyBill(preset)}
                >
                  ₹{preset.toLocaleString('en-IN')}
                </button>
              ))}
            </div>

            <div className="estimator-results">
              <div className="result-tile highlight">
                <small>Recommended System</small>
                <strong>
                  <AnimatedNumber value={estimatedKw} decimals={1} /> kW Rooftop
                </strong>
              </div>
              <div className="result-tile highlight">
                <small>Est. Yearly Savings</small>
                <strong>
                  ₹<AnimatedNumber value={annualSavings} />
                </strong>
              </div>
              <div className="result-tile">
                <small>Monthly Solar Output</small>
                <strong>
                  ~<AnimatedNumber value={monthlyUnits} /> Units
                </strong>
              </div>
              <div className="result-tile">
                <small>Roof Space Needed</small>
                <strong>
                  ~<AnimatedNumber value={roofAreaSqFt} /> sq. ft.
                </strong>
              </div>
            </div>

            <div className="estimator-meter-wrap">
              <div className="estimator-meter-label">
                <span>Capacity Scale</span>
                <span>{estimatedKw} kW / 10.5 kW Residential-Commercial</span>
              </div>
              <div className="estimator-meter-track">
                <div
                  className="estimator-meter-fill"
                  style={{ width: `${offsetPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn-solar"
              style={{ width: '100%' }}
              onClick={handleBookEstimate}
            >
              Get Exact Quote for {estimatedKw} kW System
              <ArrowRight size={17} />
            </button>
          </TiltGlassCard>
        </RevealBlock>
      </div>
    </section>
  )
}
