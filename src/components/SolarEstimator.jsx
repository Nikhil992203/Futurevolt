import { useMemo, useState } from 'react'
import { ArrowRight, Leaf, Sun, TreePine, TrendingUp } from 'lucide-react'
import { HERO_MEDIA, SYSTEM_SIZE_OPTIONS } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { AnimatedNumber, RevealBlock, TiltGlassCard } from './ReactivePrimitives'

const BILL_PRESETS = [2000, 3500, 5000, 8000, 12000]

export default function SolarEstimator({ onSelectPlan }) {
  const { t } = useLanguage()
  const [monthlyBill, setMonthlyBill] = useState(3500)
  const [hoverYear, setHoverYear] = useState(null)

  const rawKw = Math.max(1, Math.min(10, monthlyBill / 1150))
  const estimatedKw = Math.round(rawKw * 2) / 2
  const monthlyUnits = Math.round(estimatedKw * 125)
  const annualSavings = Math.round(estimatedKw * 125 * 12 * 8.5)
  const roofAreaSqFt = Math.round(estimatedKw * 90)
  const treesSaved = Math.round(estimatedKw * 18)

  // 25-year cumulative savings with 3% annual tariff inflation & 0.5% panel degradation
  const roiSeries = useMemo(() => {
    const points = [{ year: 0, totalSavings: 0 }]
    let cumulative = 0
    for (let yr = 1; yr <= 25; yr++) {
      const yearYield = annualSavings * Math.pow(1.03, yr - 1) * Math.pow(0.995, yr - 1)
      cumulative += yearYield
      points.push({ year: yr, totalSavings: Math.round(cumulative) })
    }
    return points
  }, [annualSavings])

  const totalSavings25Yr = roiSeries[25].totalSavings

  // SVG Chart Geometry
  const chartW = 460
  const chartH = 148
  const padL = 12
  const padR = 12
  const padT = 16
  const padB = 22
  const maxVal = Math.max(1, roiSeries[25].totalSavings)

  const mapX = (yr) => padL + (yr / 25) * (chartW - padL - padR)
  const mapY = (val) => padT + ((maxVal - val) / maxVal) * (chartH - padT - padB)
  const baseY = mapY(0)

  const linePath = roiSeries
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.year).toFixed(1)} ${mapY(pt.totalSavings).toFixed(1)}`)
    .join(' ')
  const areaPath = `${linePath} L ${mapX(25).toFixed(1)} ${baseY.toFixed(1)} L ${mapX(0).toFixed(1)} ${baseY.toFixed(1)} Z`

  const activePoint = hoverYear !== null ? roiSeries[hoverYear] : roiSeries[25]

  const handleBookEstimate = () => {
    const roundedOptionKw = Math.round(estimatedKw)
    const matchedOption =
      SYSTEM_SIZE_OPTIONS.find((opt) => opt.startsWith(`${roundedOptionKw} kW`)) ||
      SYSTEM_SIZE_OPTIONS.find((opt) => opt.startsWith(`${estimatedKw} kW`)) ||
      '3 kW Residential Rooftop'

    onSelectPlan({
      capacity: matchedOption,
      monthlyBill,
      estimatedKw,
    })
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
            {t.estimator.kicker}
          </div>
          <h2>{t.estimator.title}</h2>
          <p>{t.estimator.subtitle}</p>

          <div className="eco-badges" style={{ marginBottom: 20 }}>
            <span className="eco-badge-pill">
              <Leaf size={15} color="#34d399" />
              ~<AnimatedNumber value={monthlyUnits} /> Units / Mo ({roofAreaSqFt} sq.ft)
            </span>
            <span className="eco-badge-pill">
              <TreePine size={15} color="#fbbf24" />
              <AnimatedNumber value={treesSaved} /> {t.estimator.trees}
            </span>
          </div>

          {/* 25-Year Cumulative Savings Curve */}
          <div className="roi-chart-card">
            <div className="roi-chart-head">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <TrendingUp size={15} color="#34d399" />
                {t.estimator.chartTitle}
              </span>
              <span className="roi-chart-badge">
                Yr {activePoint.year}: ₹{activePoint.totalSavings.toLocaleString('en-IN')}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="roi-svg-chart"
              role="img"
              aria-label="25 year cumulative solar savings curve"
              onMouseLeave={() => setHoverYear(null)}
            >
              <defs>
                <linearGradient id="roiFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              <path d={areaPath} fill="url(#roiFill)" />
              <path d={linePath} fill="none" stroke="#34d399" strokeWidth="2.6" strokeLinecap="round" />

              <circle
                cx={mapX(activePoint.year)}
                cy={mapY(activePoint.totalSavings)}
                r="5"
                fill="#fbbf24"
                stroke="#04150f"
                strokeWidth="2"
              />

              {roiSeries.map((pt) => (
                <rect
                  key={pt.year}
                  x={mapX(pt.year) - 8}
                  y={0}
                  width={16}
                  height={chartH}
                  fill="transparent"
                  onMouseEnter={() => setHoverYear(pt.year)}
                />
              ))}

              <text x={padL} y={chartH - 4} fontSize="10" fill="#82ae9c">Yr 0</text>
              <text x={mapX(12)} y={chartH - 4} textAnchor="middle" fontSize="10" fill="#82ae9c">Yr 12</text>
              <text x={chartW - padR} y={chartH - 4} textAnchor="end" fontSize="10" fill="#34d399">Yr 25</text>
            </svg>
          </div>
        </RevealBlock>

        <RevealBlock delay={100}>
          <TiltGlassCard className="estimator-card" maxTilt={6}>
            <div className="estimator-top">
              <h3>{t.estimator.billTitle}</h3>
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
                <small>{t.estimator.recommended}</small>
                <strong>
                  <AnimatedNumber value={estimatedKw} decimals={1} /> kW Rooftop
                </strong>
              </div>
              <div className="result-tile highlight">
                <small>{t.estimator.yearlySavings}</small>
                <strong>
                  ₹<AnimatedNumber value={annualSavings} />
                </strong>
              </div>
              <div className="result-tile">
                <small>{t.estimator.monthlyUnits}</small>
                <strong>
                  ~<AnimatedNumber value={monthlyUnits} /> Units
                </strong>
              </div>
              <div className="result-tile">
                <small>{t.estimator.roofSpace}</small>
                <strong>
                  ~<AnimatedNumber value={roofAreaSqFt} /> sq. ft.
                </strong>
              </div>
            </div>

            <div className="result-tile highlight" style={{ marginBottom: 18 }}>
              <small>{t.estimator.roi25}</small>
              <strong>
                ₹<AnimatedNumber value={totalSavings25Yr} />
              </strong>
            </div>

            <button
              type="button"
              className="btn btn-solar"
              style={{ width: '100%' }}
              onClick={handleBookEstimate}
            >
              {t.estimator.ctaQuote} {estimatedKw} kW
              <ArrowRight size={17} />
            </button>
          </TiltGlassCard>
        </RevealBlock>
      </div>
    </section>
  )
}
