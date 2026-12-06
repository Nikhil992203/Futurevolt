import { useEffect, useRef, useState } from 'react'

/**
 * Smoothly animates numeric values whenever `value` changes.
 */
export function AnimatedNumber({ value, duration = 420, decimals = 0, formatter }) {
  const [display, setDisplay] = useState(value)
  const currentRef = useRef(value)

  useEffect(() => {
    const startVal = currentRef.current
    const endVal = value
    if (startVal === endVal) return

    let frameId = 0
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextVal = startVal + (endVal - startVal) * eased
      currentRef.current = nextVal
      setDisplay(nextVal)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        currentRef.current = endVal
        setDisplay(endVal)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [value, duration])

  const rounded =
    decimals > 0 ? Number(display.toFixed(decimals)) : Math.round(display)

  if (formatter) {
    return <>{formatter(rounded)}</>
  }
  return <>{rounded.toLocaleString('en-IN')}</>
}

/**
 * 3D cursor-reactive glassmorphic card with specular spotlight glare
 * and optional gentle idle 3D waving motion.
 */
export function TiltGlassCard({
  children,
  className = '',
  maxTilt = 9,
  wave = false,
  waveDelay = 0,
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * (maxTilt * 2)
    const ry = (px - 0.5) * (maxTilt * 2)

    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
  }

  const handlePointerEnter = () => {
    setHovered(true)
  }

  const handlePointerLeave = () => {
    setHovered(false)
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '50%')
  }

  return (
    <Component
      ref={cardRef}
      className={`tilt-3d-card ${wave ? 'wave-3d-float' : ''} ${
        hovered ? 'is-tilting' : ''
      } ${className}`}
      style={{ '--wave-delay': `${waveDelay}s` }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      <div className="tilt-3d-glare" aria-hidden="true" />
      {children}
    </Component>
  )
}

/**
 * 3D waving image surface with solar shimmer sweep and interactive depth.
 */
export function WaveImage3D({
  src,
  alt,
  className = '',
  waveDelay = 0,
  children,
  onClick,
  onKeyDown,
  role,
  tabIndex,
}) {
  const wrapRef = useRef(null)

  const handlePointerMove = (e) => {
    const el = wrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 14
    const ry = (px - 0.5) * 14
    el.style.setProperty('--img-rx', `${rx.toFixed(2)}deg`)
    el.style.setProperty('--img-ry', `${ry.toFixed(2)}deg`)
    el.style.setProperty('--img-mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--img-my', `${(py * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const el = wrapRef.current
    if (!el) return
    el.style.setProperty('--img-rx', '0deg')
    el.style.setProperty('--img-ry', '0deg')
    el.style.setProperty('--img-mx', '50%')
    el.style.setProperty('--img-my', '50%')
  }

  return (
    <div
      ref={wrapRef}
      className={`wave-img-stage ${className}`}
      style={{ '--wave-delay': `${waveDelay}s` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
    >
      <div className="wave-img-inner">
        <img src={src} alt={alt} />
        <div className="wave-img-sheen" aria-hidden="true" />
        <div className="wave-img-vignette" aria-hidden="true" />
      </div>
      {children}
    </div>
  )
}

/**
 * Scroll-reveal wrapper triggered once when entering the viewport.
 */
export function RevealBlock({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/**
 * Lightweight ambient canvas of glowing solar photons & interactive cursor aura.
 */
export function SolarParticlesCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    const mouse = { x: width * 0.5, y: height * 0.35, active: false }

    const count = Math.min(36, Math.max(18, Math.floor(width / 44)))
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.32,
      hue: i % 3 === 0 ? '251, 191, 36' : i % 2 === 0 ? '52, 211, 153' : '56, 189, 248',
      alpha: 0.22 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
    }))

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const onPointerMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let rafId = 0
    let tick = 0

    const render = () => {
      tick += 0.015
      ctx.clearRect(0, 0, width, height)

      if (mouse.active) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260)
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.09)')
        grad.addColorStop(0.45, 'rgba(251, 191, 36, 0.04)')
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = grad
        ctx.fillRect(mouse.x - 260, mouse.y - 260, 520, 520)
      }

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.16
        p.y += p.vy

        if (mouse.active) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.hypot(dx, dy)
          if (dist > 8 && dist < 170) {
            p.x += (dx / dist) * 0.22
            p.y += (dy / dist) * 0.22
          }
        }

        if (p.y < -12) {
          p.y = height + 12
          p.x = Math.random() * width
        }
        if (p.x < -12) p.x = width + 12
        if (p.x > width + 12) p.x = -12

        const pulse = 0.72 + Math.sin(tick * 2 + p.phase) * 0.28
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue}, ${(p.alpha * pulse).toFixed(3)})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="solar-particles-canvas" aria-hidden="true" />
}
