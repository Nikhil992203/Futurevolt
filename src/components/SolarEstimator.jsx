import { useState } from 'react'
import { ArrowRight, Leaf, Sun, TreePine } from 'lucide-react'
import { HERO_MEDIA } from '../data/siteData'

const BILL_PRESETS = [2000, 3500, 5000, 8000, 12000]

export default function SolarEstimator({ onSelectPlan }) {
  const [monthlyBill, setMonthlyBill] = useState(3500)

  const estimatedKw = Math.max(1, Math.min(12, Math.round(monthlyBill / 1150)))
  const monthlyUnits = estimatedKw * 125
  const annualSavings = Math.round(estimatedKw * 125 * 12 * 8.5)
  const roofAreaSqFt = estimatedKw * 90
  const treesSaved = Math.round(estimatedKw * 18)

  const handleBookEstimate = () => {
    let optionValue = '3 kW Residential Rooftop'
    if (estimatedKw <= 2) optionValue = '2 kW Residential Rooftop'
    else if (estimatedKw === 3) optionValue = '3 kW Residential Rooftop'
    else if (estimatedKw <= 6) optionValue = '5 kW Home / Villa System'
    else optionValue = '10 kW+ Commercial / Industrial'

    onSelectPlan(optionValue, monthlyBill, estimatedKw)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="estimator" className="estimator-section">
      <img
        src={HERO_MEDIA.ecoBackdrop}
        alt="Sunlit green forest canopy and solar home"
        className="estimator-bg-img"
      />
      <div className="estimator-overlay" aria-hidden="true" />

      <div className="container estimator-grid">
        <div className="estimator-copy">
          <div className="eyebrow-nature">
            <Sun size={15} color="#fbbf24" />
            Instant Solar Savings Estimator
          </div>
          <h2>Turn Every Sunny Morning Into Lower Bills &amp; Greener Living</h2>
          <p>
            Slide to your average monthly electricity bill to see the right FutureVolt rooftop
            system size, estimated annual savings, terrace area needed, and your positive
            environmental impact.
          </p>
          <div className="eco-badges">
            <span className="eco-badge-pill">
              <Leaf size={15} />
              Zero Carbon Rooftop Power
            </span>
            <span className="eco-badge-pill">
              <TreePine size={15} />
              {treesSaved} Trees Equivalent / Year
            </span>
          </div>
        </div>

        <div className="estimator-card">
          <div className="estimator-top">
            <h3>Monthly Electricity Bill</h3>
            <span className="bill-display">₹{monthlyBill.toLocaleString('en-IN')}</span>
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
              <strong>{estimatedKw} kW Rooftop</strong>
            </div>
            <div className="result-tile highlight">
              <small>Est. Yearly Savings</small>
              <strong>₹{annualSavings.toLocaleString('en-IN')}</strong>
            </div>
            <div className="result-tile">
              <small>Monthly Solar Output</small>
              <strong>~{monthlyUnits} Units</strong>
            </div>
            <div className="result-tile">
              <small>Roof Space Needed</small>
              <strong>~{roofAreaSqFt} sq. ft.</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={handleBookEstimate}
          >
            Get Exact Quote for {estimatedKw} kW System
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
