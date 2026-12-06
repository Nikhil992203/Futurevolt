import { useId } from 'react'

export default function BrandLogo({ className = 'brand-logo' }) {
  const uid = useId().replace(/:/g, '')
  const blueGrad = `fv-blue-${uid}`
  const blueHighlight = `fv-blue-hi-${uid}`
  const silverGrad = `fv-silver-${uid}`
  const silverShade = `fv-silver-sh-${uid}`
  const whiteText = `fv-white-${uid}`
  const voltText = `fv-volt-${uid}`
  const ruleLeft = `fv-rule-l-${uid}`
  const ruleRight = `fv-rule-r-${uid}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 540 164"
      role="img"
      aria-label="FutureVolt Enterprises"
      className={`${className} notranslate`}
    >
      <defs>
        <linearGradient id={blueGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#003b8e" />
        </linearGradient>

        <linearGradient id={blueHighlight} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>

        <linearGradient id={silverGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        <linearGradient id={silverShade} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>

        <linearGradient id={whiteText} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d9f0e4" />
        </linearGradient>

        <linearGradient id={voltText} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <linearGradient id={ruleLeft} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
          <stop offset="100%" stopColor="#d9f0e4" stopOpacity="0.85" />
        </linearGradient>

        <linearGradient id={ruleRight} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d9f0e4" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* FV Vector Lightning Emblem */}
      <g>
        {/* Outer Sapphire V Frame */}
        <polygon
          points="134,10 176,10 92,156 16,60 40,60 92,126"
          fill={`url(#${blueGrad})`}
          stroke={`url(#${blueHighlight})`}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Crisp Inner Facet on Right V Arm */}
        <polygon
          points="146,18 164,18 93,142 84,128"
          fill="rgba(224, 242, 254, 0.22)"
        />

        {/* Upper Silver F Lightning Wing + Nested V */}
        <polygon
          points="6,10 124,10 114,28 46,28 56,45 104,45 94,63 68,63 92,98 117,44 130,44 92,118 36,48 16,48 30,33 10,33"
          fill={`url(#${silverGrad})`}
          stroke="#0a2547"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Lower Left Lightning Bolt Accent */}
        <polygon
          points="12,56 34,56 51,78 36,78 55,100 18,71 29,71"
          fill={`url(#${silverShade})`}
          stroke="#bae6fd"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Specular Top Edge Highlight */}
        <polyline
          points="11,13 119,13 112,26"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.75"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Crisp Vector Wordmark */}
      <text
        x="194"
        y="92"
        fontFamily="'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
        fontSize="50"
        fontWeight="800"
        letterSpacing="1.2"
      >
        <tspan fill={`url(#${whiteText})`}>FUTURE</tspan>
        <tspan fill={`url(#${voltText})`}>VOLT</tspan>
      </text>

      {/* Sub-label ENTERPRISES with flanking tapered lines */}
      <line x1="194" y1="118" x2="250" y2="118" stroke={`url(#${ruleLeft})`} strokeWidth="1.8" />
      <text
        x="362"
        y="123"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
        fontSize="15"
        fontWeight="700"
        letterSpacing="7.4"
        fill="#d9f0e4"
      >
        ENTERPRISES
      </text>
      <line x1="474" y1="118" x2="532" y2="118" stroke={`url(#${ruleRight})`} strokeWidth="1.8" />
    </svg>
  )
}
