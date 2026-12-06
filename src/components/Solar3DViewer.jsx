import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Box, Eye, RotateCw, Sun, Sunset, Sunrise, Zap } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { RevealBlock, TiltGlassCard } from './ReactivePrimitives'

const CAPACITY_CONFIGS = [
  { kw: 1, panels: 2, label: '1 kW (2 Panels)' },
  { kw: 2, panels: 4, label: '2 kW (4 Panels)' },
  { kw: 3, panels: 6, label: '3 kW (6 Panels)' },
  { kw: 5, panels: 10, label: '5 kW (10 Panels)' },
]

const SUN_PRESETS = {
  morning: {
    pos: [11, 7.5, 8],
    color: 0xffdf9e,
    intensity: 2.2,
    sky: 0x06211c,
    ambient: 0x7dd3fc,
  },
  noon: {
    pos: [2, 15, 7],
    color: 0xfff8e7,
    intensity: 2.9,
    sky: 0x051a24,
    ambient: 0xa7f3d0,
  },
  sunset: {
    pos: [-12, 5.2, 8],
    color: 0xffa64d,
    intensity: 2.0,
    sky: 0x161422,
    ambient: 0xfbbf24,
  },
}

const PART_CAMERA_TARGETS = {
  all: { pos: [9.5, 6.8, 10.5], target: [0, 1.3, 0] },
  panels: { pos: [4.2, 5.4, 5.6], target: [-0.6, 2.3, -0.3] },
  structure: { pos: [5.2, 2.6, 5.8], target: [-0.6, 0.9, 0.2] },
  safety: { pos: [6.5, 3.2, 4.4], target: [3.2, 1.5, -1.6] },
  earthing: { pos: [7.6, 3.0, 5.6], target: [4.2, 1.2, 1.8] },
}

export default function Solar3DViewer() {
  const { t } = useLanguage()
  const mountRef = useRef(null)
  const sceneStateRef = useRef(null)

  const [selectedKw, setSelectedKw] = useState(3)
  const [sunMode, setSunMode] = useState('noon')
  const [focusPart, setFocusPart] = useState('all')
  const [autoRotate, setAutoRotate] = useState(true)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 640
    const height = container.clientHeight || 420

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x041612)
    scene.fog = new THREE.FogExp2(0x041612, 0.025)

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(9.5, 6.8, 10.5)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.07
    controls.enableZoom = true
    controls.minDistance = 5
    controls.maxDistance = 20
    controls.maxPolarAngle = Math.PI / 2 - 0.05
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.75
    controls.target.set(0, 1.3, 0)

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xa7f3d0, 0x062118, 0.85)
    scene.add(hemiLight)

    const sunLight = new THREE.DirectionalLight(0xfff8e7, 2.8)
    sunLight.position.set(2, 15, 7)
    sunLight.castShadow = true
    sunLight.shadow.mapSize.set(1024, 1024)
    sunLight.shadow.camera.near = 1
    sunLight.shadow.camera.far = 35
    sunLight.shadow.camera.left = -9
    sunLight.shadow.camera.right = 9
    sunLight.shadow.camera.top = 9
    sunLight.shadow.camera.bottom = -9
    scene.add(sunLight)

    // Sun Orb Visual
    const sunOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.65, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    )
    sunOrb.position.set(2, 11.5, 5.5)
    scene.add(sunOrb)

    // Terrace Base Slab + Parapet Walls
    const terraceGroup = new THREE.Group()
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x3a4742,
      roughness: 0.85,
      metalness: 0.05,
    })
    const slab = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.45, 8.2), slabMat)
    slab.position.y = -0.22
    slab.receiveShadow = true
    terraceGroup.add(slab)

    // Subtle Terrace Tile Grid
    const tileGrid = new THREE.GridHelper(11, 14, 0x10b981, 0x1e3a30)
    tileGrid.position.y = 0.015
    tileGrid.material.opacity = 0.35
    tileGrid.material.transparent = true
    terraceGroup.add(tileGrid)

    // Low Parapet Wall (Back + Left + Right Back)
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x4b5c55, roughness: 0.8 })
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.4, 1.65, 0.28), wallMat)
    backWall.position.set(0, 0.82, -3.96)
    backWall.castShadow = true
    backWall.receiveShadow = true
    terraceGroup.add(backWall)

    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.9, 8.2), wallMat)
    sideWall.position.set(-5.56, 0.45, 0)
    sideWall.castShadow = true
    sideWall.receiveShadow = true
    terraceGroup.add(sideWall)

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.35, 3.6), wallMat)
    rightWall.position.set(4.1, 1.18, -2.2)
    rightWall.castShadow = true
    rightWall.receiveShadow = true
    terraceGroup.add(rightWall)
    scene.add(terraceGroup)

    // Dynamic Array Group (Panels + Cement Blocks + GI Structure)
    const panelsGroup = new THREE.Group()
    const structureGroup = new THREE.Group()
    scene.add(structureGroup)
    scene.add(panelsGroup)

    // Safety Wall Station (Inverter + DCDB + ACDB)
    const safetyGroup = new THREE.Group()
    const invBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 1.05, 0.32),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.25 })
    )
    invBody.position.set(3.85, 1.45, -1.9)
    invBody.castShadow = true
    safetyGroup.add(invBody)

    const invScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.24, 0.03),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    )
    invScreen.position.set(3.69, 1.48, -1.9)
    invScreen.rotation.y = -Math.PI / 2
    safetyGroup.add(invScreen)

    const dcdbBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.62, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.3 })
    )
    dcdbBox.position.set(3.88, 1.45, -2.65)
    dcdbBox.castShadow = true
    safetyGroup.add(dcdbBox)

    const acdbBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.62, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.3 })
    )
    acdbBox.position.set(3.88, 1.45, -1.15)
    acdbBox.castShadow = true
    safetyGroup.add(acdbBox)

    // Glowing DC/AC Conduit Pipe
    const conduit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 2.2, 12),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.35 })
    )
    conduit.rotation.x = Math.PI / 2
    conduit.position.set(3.86, 0.88, -1.9)
    safetyGroup.add(conduit)
    scene.add(safetyGroup)

    // Copper Earthing Rod + Lightning Arrester Mast
    const earthingGroup = new THREE.Group()
    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.22,
    })
    const earthPit = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.22, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 })
    )
    earthPit.position.set(4.55, 0.11, 1.9)
    earthPit.castShadow = true
    earthingGroup.add(earthPit)

    const copperRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.05, 16), copperMat)
    copperRod.position.set(4.55, 0.55, 1.9)
    copperRod.castShadow = true
    earthingGroup.add(copperRod)

    const laMast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.055, 3.2, 14),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 })
    )
    laMast.position.set(4.1, 2.3, -3.65)
    laMast.castShadow = true
    earthingGroup.add(laMast)

    const laTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 16), copperMat)
    laTip.position.set(4.1, 4.05, -3.65)
    earthingGroup.add(laTip)
    scene.add(earthingGroup)

    // Animated Flowing Energy Photons
    const pulseSpheres = Array.from({ length: 12 }, (_, i) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 12, 12),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfbbf24 : 0x34d399 })
      )
      scene.add(m)
      return { mesh: m, offset: i / 12 }
    })

    // Build Solar Array Builder Function
    const panelGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0b2545,
      roughness: 0.14,
      metalness: 0.55,
    })
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.78,
      roughness: 0.26,
    })
    const giPipeMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.72,
      roughness: 0.3,
    })
    const cementMat = new THREE.MeshStandardMaterial({
      color: 0x7c8582,
      roughness: 0.92,
      metalness: 0.04,
    })

    const rebuildArray = (kw) => {
      panelsGroup.clear()
      structureGroup.clear()

      const count = kw === 1 ? 2 : kw === 2 ? 4 : kw === 3 ? 6 : 10
      const cols = count <= 4 ? count : Math.ceil(count / 2)
      const rows = count <= 4 ? 1 : 2

      const panelW = 1.15
      const panelH = 1.85
      const gap = 0.12
      const totalW = cols * panelW + (cols - 1) * gap
      const startX = -1.1 - totalW / 2 + panelW / 2

      for (let r = 0; r < rows; r++) {
        const zCenter = rows === 1 ? -0.3 : r === 0 ? -1.45 : 1.05
        const rowCols = r === 0 ? cols : count - cols

        // GI Horizontal Rails
        const railW = rowCols * (panelW + gap)
        const railCenterX = startX + ((rowCols - 1) * (panelW + gap)) / 2
        const rail1 = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.06, 0.06), giPipeMat)
        rail1.position.set(railCenterX, 1.38, zCenter - 0.36)
        const rail2 = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.06, 0.06), giPipeMat)
        rail2.position.set(railCenterX, 1.02, zCenter + 0.38)
        structureGroup.add(rail1, rail2)

        for (let c = 0; c < rowCols; c++) {
          const x = startX + c * (panelW + gap)

          // Cement Blocks + GI Legs (front & back)
          for (const [zLeg, legH] of [
            [zCenter - 0.45, 1.38],
            [zCenter + 0.45, 0.98],
          ]) {
            const block = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.42), cementMat)
            block.position.set(x, 0.12, zLeg)
            block.castShadow = true
            block.receiveShadow = true
            structureGroup.add(block)

            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, legH, 10), giPipeMat)
            leg.position.set(x, 0.22 + legH / 2, zLeg)
            leg.castShadow = true
            structureGroup.add(leg)
          }

          // Tilted Solar Panel + Aluminium Frame + Cell Grid Lines
          const panelAssembly = new THREE.Group()
          panelAssembly.position.set(x, 1.28, zCenter)
          panelAssembly.rotation.x = 0.36 // ~21 deg south tilt

          const frame = new THREE.Mesh(
            new THREE.BoxGeometry(panelW, 0.06, panelH),
            frameMat
          )
          frame.castShadow = true
          frame.receiveShadow = true
          panelAssembly.add(frame)

          const glass = new THREE.Mesh(
            new THREE.BoxGeometry(panelW - 0.07, 0.025, panelH - 0.07),
            panelGlassMat
          )
          glass.position.y = 0.025
          panelAssembly.add(glass)

          // Crisp Grid Cell Lines
          for (let g = -2; g <= 2; g++) {
            const line = new THREE.Mesh(
              new THREE.BoxGeometry(panelW - 0.08, 0.006, 0.012),
              frameMat
            )
            line.position.set(0, 0.04, g * 0.32)
            panelAssembly.add(line)
          }
          for (let v = -1; v <= 1; v++) {
            const vline = new THREE.Mesh(
              new THREE.BoxGeometry(0.012, 0.006, panelH - 0.08),
              frameMat
            )
            vline.position.set(v * 0.32, 0.04, 0)
            panelAssembly.add(vline)
          }

          panelsGroup.add(panelAssembly)
        }
      }
    }

    rebuildArray(3)

    const targetCamPos = new THREE.Vector3(9.5, 6.8, 10.5)
    const targetLookAt = new THREE.Vector3(0, 1.3, 0)
    let animatingCamera = false

    sceneStateRef.current = {
      rebuildArray,
      setSunPreset: (mode) => {
        const cfg = SUN_PRESETS[mode] || SUN_PRESETS.noon
        sunLight.position.set(...cfg.pos)
        sunLight.color.setHex(cfg.color)
        sunLight.intensity = cfg.intensity
        sunOrb.position.set(cfg.pos[0] * 0.85, cfg.pos[1] * 0.82, cfg.pos[2] * 0.85)
        sunOrb.material.color.setHex(cfg.color)
        scene.background.setHex(cfg.sky)
        scene.fog.color.setHex(cfg.sky)
        hemiLight.color.setHex(cfg.ambient)
      },
      focusPartView: (part) => {
        const view = PART_CAMERA_TARGETS[part] || PART_CAMERA_TARGETS.all
        targetCamPos.set(...view.pos)
        targetLookAt.set(...view.target)
        animatingCamera = true

        // Subtle highlight glow on focused component
        panelGlassMat.emissive.setHex(part === 'panels' ? 0x0284c7 : 0x000000)
        panelGlassMat.emissiveIntensity = part === 'panels' ? 0.35 : 0
        giPipeMat.emissive.setHex(part === 'structure' ? 0x10b981 : 0x000000)
        giPipeMat.emissiveIntensity = part === 'structure' ? 0.45 : 0
        invBody.material.emissive.setHex(part === 'safety' ? 0x38bdf8 : 0x000000)
        invBody.material.emissiveIntensity = part === 'safety' ? 0.25 : 0
        copperMat.emissive.setHex(part === 'earthing' ? 0xf59e0b : 0x000000)
        copperMat.emissiveIntensity = part === 'earthing' ? 0.5 : 0
      },
      setAutoRotate: (val) => {
        controls.autoRotate = val
      },
    }

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const tElapsed = clock.getElapsedTime()

      if (animatingCamera) {
        camera.position.lerp(targetCamPos, 0.08)
        controls.target.lerp(targetLookAt, 0.08)
        if (camera.position.distanceTo(targetCamPos) < 0.06) {
          animatingCamera = false
        }
      }

      // Animate glowing power flow from panels -> DCDB -> Inverter -> ACDB
      for (const p of pulseSpheres) {
        const prog = (tElapsed * 0.32 + p.offset) % 1
        if (prog < 0.45) {
          const u = prog / 0.45
          p.mesh.position.set(-1.1 + u * 4.95, 1.35 - u * 0.47, -0.8 - u * 1.85)
        } else {
          const u = (prog - 0.45) / 0.55
          p.mesh.position.set(3.86, 0.88 + Math.sin(u * Math.PI) * 0.2, -2.65 + u * 1.55)
        }
      }

      controls.update()
      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      controls.dispose()
      renderer.dispose()
    }
  }, [])

  useEffect(() => {
    sceneStateRef.current?.rebuildArray(selectedKw)
  }, [selectedKw])

  useEffect(() => {
    sceneStateRef.current?.setSunPreset(sunMode)
  }, [sunMode])

  useEffect(() => {
    sceneStateRef.current?.focusPartView(focusPart)
  }, [focusPart])

  useEffect(() => {
    sceneStateRef.current?.setAutoRotate(autoRotate)
  }, [autoRotate])

  return (
    <section id="model3d" className="section section-nature-mint">
      <div className="container">
        <RevealBlock className="section-header">
          <span className="section-kicker">
            <Box size={14} />
            {t.viewer3d.kicker}
          </span>
          <h2 className="section-title">{t.viewer3d.title}</h2>
          <p className="section-subtitle">{t.viewer3d.subtitle}</p>
        </RevealBlock>

        <RevealBlock delay={70}>
          <TiltGlassCard className="viewer-3d-shell" maxTilt={2}>
            <div className="viewer-3d-stage-wrap">
              <div ref={mountRef} className="viewer-3d-canvas-host" />

              <div className="viewer-3d-hud-top">
                <span className="viewer-hud-badge">
                  <Eye size={13} color="#fbbf24" />
                  {t.viewer3d.dragHint}
                </span>
                <button
                  type="button"
                  className={`viewer-hud-btn ${autoRotate ? 'active' : ''}`}
                  onClick={() => setAutoRotate((prev) => !prev)}
                >
                  <RotateCw size={13} />
                  {autoRotate ? '360° Auto' : 'Manual'}
                </button>
              </div>
            </div>

            <div className="viewer-3d-controls">
              <div className="viewer-control-block">
                <span className="viewer-control-label">{t.viewer3d.sizeLabel}</span>
                <div className="viewer-pill-row">
                  {CAPACITY_CONFIGS.map((cfg) => (
                    <button
                      key={cfg.kw}
                      type="button"
                      className={`viewer-pill-btn ${selectedKw === cfg.kw ? 'active' : ''}`}
                      onClick={() => setSelectedKw(cfg.kw)}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="viewer-control-block">
                <span className="viewer-control-label">{t.viewer3d.sunLabel}</span>
                <div className="viewer-pill-row">
                  <button
                    type="button"
                    className={`viewer-pill-btn ${sunMode === 'morning' ? 'active' : ''}`}
                    onClick={() => setSunMode('morning')}
                  >
                    <Sunrise size={13} />
                    {t.viewer3d.morning}
                  </button>
                  <button
                    type="button"
                    className={`viewer-pill-btn ${sunMode === 'noon' ? 'active' : ''}`}
                    onClick={() => setSunMode('noon')}
                  >
                    <Sun size={13} />
                    {t.viewer3d.noon}
                  </button>
                  <button
                    type="button"
                    className={`viewer-pill-btn ${sunMode === 'sunset' ? 'active' : ''}`}
                    onClick={() => setSunMode('sunset')}
                  >
                    <Sunset size={13} />
                    {t.viewer3d.sunset}
                  </button>
                </div>
              </div>

              <div className="viewer-control-block">
                <span className="viewer-control-label">{t.viewer3d.focusLabel}</span>
                <div className="viewer-pill-row">
                  {Object.entries(t.viewer3d.parts).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={`viewer-pill-btn ${focusPart === key ? 'active' : ''}`}
                      onClick={() => setFocusPart(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="viewer-part-callout">
                <Zap size={16} color="#fbbf24" />
                <p>{t.viewer3d.partNotes[focusPart]}</p>
              </div>
            </div>
          </TiltGlassCard>
        </RevealBlock>
      </div>
    </section>
  )
}
