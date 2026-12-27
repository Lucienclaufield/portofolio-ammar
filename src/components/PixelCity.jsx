import { useEffect, useRef, useState } from 'react'

const PORTRAIT_MOODS = [
  { id: 'HOLO_MODE', sprite: './mascot/holo.png', label: 'Hologram' },
  { id: 'RAIN_MODE', sprite: './mascot/umbrella.png', label: 'Hujan' },
  { id: 'IDLE_MODE', sprite: './mascot/stand.png', label: 'Siap' },
  { id: 'CODE_MODE', sprite: './mascot/laptop.png', label: 'Ngoding' },
  { id: 'HYPE_MODE', sprite: './mascot/jump.png', label: 'Hype' },
  { id: 'CHILL_MODE', sprite: './mascot/music.png', label: 'Santai' },
]

function AmbientSkyCanvas({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const stars = Array.from({ length: 68 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.62,
      size: Math.random() > 0.78 ? 2.5 : 1.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.018,
      tint: Math.random() > 0.8 ? '#00f5d4' : Math.random() > 0.88 ? '#ffd166' : '#f4f3ff',
    }))

    const rain = Array.from({ length: 62 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 10 + Math.random() * 20,
      speed: 4 + Math.random() * 5,
      alpha: 0.08 + Math.random() * 0.16,
      cyan: Math.random() > 0.62,
    }))

    // Distant flying neon traffic streaks above the skyline
    const traffic = Array.from({ length: 9 }, (_, i) => ({
      x: Math.random() * width,
      yRatio: 0.66 + (i % 4) * 0.055,
      speed: (i % 2 === 0 ? 1 : -1) * (0.45 + Math.random() * 0.7),
      len: 12 + Math.random() * 18,
      color: i % 3 === 0 ? '#00f5d4' : i % 3 === 1 ? '#ff4d94' : '#ffd166',
    }))

    let shootTimer = 90
    let shooting = null

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const s of stars) {
        ctx.globalAlpha = 0.55
        ctx.fillStyle = s.tint
        ctx.fillRect(Math.round(s.x * width), Math.round(s.y * height), s.size, s.size)
      }
      ctx.globalAlpha = 1
    }

    if (!active) {
      drawStatic()
      window.addEventListener('resize', resize)
      return () => window.removeEventListener('resize', resize)
    }

    let tick = 0
    const render = () => {
      tick += 1
      ctx.clearRect(0, 0, width, height)

      // Twinkling pixel stars
      for (const s of stars) {
        const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(tick * s.speed + s.phase))
        ctx.globalAlpha = twinkle
        ctx.fillStyle = s.tint
        ctx.fillRect(Math.round(s.x * width), Math.round(s.y * height), s.size, s.size)
      }

      // Occasional shooting star
      shootTimer -= 1
      if (shootTimer <= 0 && !shooting) {
        shooting = {
          x: Math.random() * width * 0.75,
          y: 30 + Math.random() * (height * 0.25),
          vx: 7 + Math.random() * 3,
          vy: 2.6 + Math.random() * 1.4,
          life: 32,
          maxLife: 32,
        }
        shootTimer = 260 + Math.floor(Math.random() * 260)
      }
      if (shooting) {
        const ratio = shooting.life / shooting.maxLife
        const grad = ctx.createLinearGradient(
          shooting.x,
          shooting.y,
          shooting.x - shooting.vx * 11,
          shooting.y - shooting.vy * 11,
        )
        grad.addColorStop(0, `rgba(244, 243, 255, ${ratio})`)
        grad.addColorStop(0.35, `rgba(0, 245, 212, ${ratio * 0.75})`)
        grad.addColorStop(1, 'rgba(0, 245, 212, 0)')
        ctx.globalAlpha = 1
        ctx.strokeStyle = grad
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(shooting.x, shooting.y)
        ctx.lineTo(shooting.x - shooting.vx * 11, shooting.y - shooting.vy * 11)
        ctx.stroke()

        shooting.x += shooting.vx
        shooting.y += shooting.vy
        shooting.life -= 1
        if (shooting.life <= 0) shooting = null
      }

      // Subtle diagonal neon rain
      ctx.lineWidth = 1
      for (const r of rain) {
        ctx.globalAlpha = r.alpha
        ctx.strokeStyle = r.cyan ? '#00f5d4' : '#9aa4ff'
        ctx.beginPath()
        ctx.moveTo(r.x, r.y)
        ctx.lineTo(r.x - r.len * 0.14, r.y + r.len)
        ctx.stroke()

        r.y += r.speed
        r.x -= r.speed * 0.14
        if (r.y > height + r.len) {
          r.y = -r.len
          r.x = Math.random() * (width + 120)
        }
      }

      // Pixel traffic light trails drifting across skyline horizon
      for (const t of traffic) {
        const ty = Math.round(height * t.yRatio)
        const dir = t.speed > 0 ? -1 : 1
        const grad = ctx.createLinearGradient(t.x, ty, t.x + dir * t.len, ty)
        grad.addColorStop(0, t.color)
        grad.addColorStop(1, 'transparent')
        ctx.globalAlpha = 0.65
        ctx.fillStyle = grad
        ctx.fillRect(Math.min(t.x, t.x + dir * t.len), ty, t.len, 2)
        ctx.globalAlpha = 0.95
        ctx.fillStyle = '#fff9d6'
        ctx.fillRect(t.x, ty, 2, 2)

        t.x += t.speed
        if (t.speed > 0 && t.x > width + 30) t.x = -30
        if (t.speed < 0 && t.x < -30) t.x = width + 30
      }

      ctx.globalAlpha = 1
      rafId = window.requestAnimationFrame(render)
    }

    const onResize = () => {
      resize()
      if (!active) drawStatic()
    }
    window.addEventListener('resize', onResize)
    rafId = window.requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', onResize)
      window.cancelAnimationFrame(rafId)
    }
  }, [active])

  return <canvas ref={canvasRef} className="sky-canvas" aria-hidden="true" />
}

export function PixelCityBackdrop({ fxEnabled = true }) {
  return (
    <div className={`city-backdrop ${fxEnabled ? 'fx-on' : 'fx-off'}`} aria-hidden="true">
      {/* Volumetric moon & horizon glow */}
      <div className="moon-haze" />
      <div className="horizon-glow" />

      {/* Searchlights slowly sweeping behind towers */}
      <div className="searchlight light-left" />
      <div className="searchlight light-right" />

      {/* Animated sky canvas: stars, shooting stars, rain, flying traffic */}
      <AmbientSkyCanvas active={fxEnabled} />

      {/* Crisp Pixel Moon */}
      <svg className="sky-moon" viewBox="0 0 20 20" shapeRendering="crispEdges">
        <rect x="6" y="1" width="8" height="18" fill="#fff2b2" />
        <rect x="4" y="2" width="12" height="16" fill="#fff2b2" />
        <rect x="2" y="4" width="16" height="12" fill="#fff2b2" />
        <rect x="1" y="6" width="18" height="8" fill="#fff2b2" />
        <rect x="6" y="5" width="3" height="2" fill="#ffd166" />
        <rect x="11" y="9" width="4" height="3" fill="#ffd166" />
        <rect x="7" y="13" width="2" height="2" fill="#f3be4f" />
        <rect x="13" y="4" width="2" height="2" fill="#f8db7a" />
      </svg>

      {/* Parallax Layer 1: Far hazy skyline */}
      <svg
        className="skyline-layer skyline-far"
        viewBox="0 0 360 110"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        <g fill="#191644">
          <rect x="0" y="52" width="24" height="58" />
          <rect x="22" y="34" width="22" height="76" />
          <rect x="30" y="22" width="4" height="12" />
          <rect x="48" y="44" width="30" height="66" />
          <rect x="76" y="24" width="22" height="86" />
          <rect x="86" y="10" width="2" height="14" />
          <rect x="102" y="48" width="28" height="62" />
          <rect x="130" y="30" width="26" height="80" />
          <rect x="142" y="16" width="2" height="14" />
          <rect x="160" y="42" width="30" height="68" />
          <rect x="188" y="20" width="24" height="90" />
          <rect x="199" y="8" width="2" height="12" />
          <rect x="216" y="46" width="26" height="64" />
          <rect x="244" y="26" width="28" height="84" />
          <rect x="256" y="12" width="2" height="14" />
          <rect x="274" y="40" width="24" height="70" />
          <rect x="296" y="28" width="28" height="82" />
          <rect x="326" y="46" width="34" height="64" />
        </g>
        {/* Distant neon rooftop signs */}
        <g fill="#ff4d94" opacity="0.55">
          <rect x="26" y="38" width="14" height="2" />
          <rect x="192" y="26" width="16" height="2" />
        </g>
        <g fill="#00f5d4" opacity="0.5">
          <rect x="134" y="35" width="18" height="2" />
          <rect x="248" y="32" width="16" height="2" />
        </g>
      </svg>

      {/* Parallax Layer 2: Mid skyline with glowing signs & beacons */}
      <svg
        className="skyline-layer skyline-mid"
        viewBox="0 0 360 110"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        <g fill="#101230">
          <rect x="0" y="64" width="32" height="46" />
          <rect x="36" y="46" width="28" height="64" />
          <rect x="48" y="36" width="2" height="10" />
          <rect x="70" y="58" width="24" height="52" />
          <rect x="98" y="38" width="32" height="72" />
          <rect x="113" y="24" width="2" height="14" />
          <rect x="136" y="54" width="34" height="56" />
          <rect x="176" y="42" width="26" height="68" />
          <rect x="208" y="58" width="30" height="52" />
          <rect x="244" y="34" width="34" height="76" />
          <rect x="260" y="18" width="2" height="16" />
          <rect x="284" y="50" width="28" height="60" />
          <rect x="316" y="40" width="44" height="70" />
        </g>

        {/* Warm & neon windows */}
        <g fill="#ffd166" opacity="0.82">
          <rect x="8" y="70" width="3" height="3" />
          <rect x="18" y="70" width="3" height="3" />
          <rect x="42" y="54" width="3" height="3" />
          <rect x="52" y="62" width="3" height="3" />
          <rect x="104" y="46" width="3" height="3" />
          <rect x="114" y="46" width="3" height="3" />
          <rect x="122" y="54" width="3" height="3" />
          <rect x="148" y="64" width="3" height="3" />
          <rect x="182" y="50" width="3" height="3" />
          <rect x="192" y="60" width="3" height="3" />
          <rect x="252" y="42" width="3" height="3" />
          <rect x="264" y="50" width="3" height="3" />
          <rect x="292" y="58" width="3" height="3" />
          <rect x="328" y="48" width="3" height="3" />
          <rect x="340" y="58" width="3" height="3" />
        </g>
        <g fill="#00f5d4" opacity="0.78" className="window-flicker">
          <rect x="18" y="78" width="3" height="3" />
          <rect x="52" y="54" width="3" height="3" />
          <rect x="78" y="66" width="3" height="3" />
          <rect x="104" y="62" width="3" height="3" />
          <rect x="158" y="64" width="3" height="3" />
          <rect x="192" y="50" width="3" height="3" />
          <rect x="218" y="66" width="3" height="3" />
          <rect x="264" y="42" width="3" height="3" />
          <rect x="334" y="66" width="3" height="3" />
        </g>
        <g fill="#ff4d94" opacity="0.9">
          <rect x="102" y="40" width="24" height="2" />
          <rect x="248" y="36" width="26" height="2" />
        </g>
        <g fill="#ff4d94" className="beacon-blink">
          <rect x="48" y="34" width="2" height="2" />
          <rect x="113" y="22" width="2" height="2" />
          <rect x="260" y="16" width="2" height="2" />
        </g>
      </svg>

      {/* Parallax Layer 3: Foreground dark silhouette anchoring bottom edge */}
      <svg
        className="skyline-layer skyline-front"
        viewBox="0 0 360 80"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        <g fill="#070817">
          <rect x="0" y="42" width="38" height="38" />
          <rect x="44" y="30" width="30" height="50" />
          <rect x="86" y="48" width="28" height="32" />
          <rect x="128" y="36" width="34" height="44" />
          <rect x="180" y="50" width="32" height="30" />
          <rect x="224" y="34" width="30" height="46" />
          <rect x="268" y="44" width="38" height="36" />
          <rect x="314" y="28" width="46" height="52" />
        </g>
        <g fill="#00f5d4" opacity="0.5">
          <rect x="48" y="36" width="2" height="2" />
          <rect x="134" y="42" width="2" height="2" />
          <rect x="230" y="40" width="2" height="2" />
          <rect x="322" y="36" width="2" height="2" />
        </g>
        <g fill="#ffd166" opacity="0.5">
          <rect x="12" y="50" width="2" height="2" />
          <rect x="58" y="42" width="2" height="2" />
          <rect x="282" y="52" width="2" height="2" />
          <rect x="336" y="44" width="2" height="2" />
        </g>
      </svg>

      {/* Atmospheric bottom mist & cinema vignette */}
      <div className="ground-mist" />
      <div className="vignette" />
    </div>
  )
}

export function ProfileFrameBackground({ photoUrl, alt }) {
  const frameRef = useRef(null)
  const [moodIdx, setMoodIdx] = useState(0)
  const mood = PORTRAIT_MOODS[moodIdx]

  const cycleMood = () => {
    if (photoUrl) return
    setMoodIdx((prev) => (prev + 1) % PORTRAIT_MOODS.length)
  }

  const handleMove = (e) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 9
    const ry = (px - 0.5) * 9
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
  }

  const handleLeave = () => {
    const el = frameRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '40%')
  }

  return (
    <div
      ref={frameRef}
      className="portrait-stage"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="portrait-frame">
        <div className="portrait-canvas">
          {/* Dedicated cinematic Pixel Night City portrait background */}
          <svg
            className="portrait-bg-svg"
            viewBox="0 0 120 144"
            preserveAspectRatio="xMidYMax slice"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="portraitSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#08071f" />
                <stop offset="48%" stopColor="#1e154e" />
                <stop offset="78%" stopColor="#461f66" />
                <stop offset="100%" stopColor="#181239" />
              </linearGradient>
              <radialGradient id="moonHalo" cx="72%" cy="22%" r="32%">
                <stop offset="0%" stopColor="#ffe8a3" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#ffe8a3" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="120" height="144" fill="url(#portraitSky)" />
            <rect width="120" height="144" fill="url(#moonHalo)" />

            {/* Stars */}
            <g fill="#f4f3ff">
              <rect x="10" y="12" width="2" height="2" />
              <rect x="26" y="22" width="1.5" height="1.5" opacity="0.7" />
              <rect x="44" y="10" width="2" height="2" fill="#00f5d4" />
              <rect x="62" y="26" width="1.5" height="1.5" opacity="0.6" />
              <rect x="102" y="14" width="2" height="2" />
              <rect x="110" y="34" width="1.5" height="1.5" opacity="0.8" />
              <rect x="16" y="38" width="1.5" height="1.5" opacity="0.6" />
            </g>

            {/* Pixel Moon */}
            <rect x="76" y="18" width="18" height="18" fill="#fff2b2" />
            <rect x="73" y="21" width="24" height="12" fill="#fff2b2" />
            <rect x="79" y="22" width="4" height="3" fill="#ffd166" />
            <rect x="86" y="28" width="4" height="3" fill="#ffd166" />

            {/* Drifting Pixel Clouds */}
            <g className="portrait-clouds" fill="#2f2162" opacity="0.72">
              <rect x="8" y="42" width="28" height="4" />
              <rect x="14" y="38" width="16" height="4" />
              <rect x="66" y="50" width="32" height="4" />
              <rect x="74" y="46" width="16" height="4" />
            </g>

            {/* Far Skyline */}
            <g fill="#19133d">
              <rect x="0" y="72" width="18" height="54" />
              <rect x="16" y="56" width="16" height="70" />
              <rect x="32" y="78" width="18" height="48" />
              <rect x="50" y="48" width="20" height="78" />
              <rect x="59" y="36" width="2" height="12" />
              <rect x="70" y="68" width="18" height="58" />
              <rect x="88" y="58" width="18" height="68" />
              <rect x="106" y="74" width="14" height="52" />
            </g>

            {/* Near Skyline */}
            <g fill="#0b0d24">
              <rect x="0" y="90" width="24" height="36" />
              <rect x="24" y="76" width="20" height="50" />
              <rect x="44" y="92" width="18" height="34" />
              <rect x="62" y="72" width="24" height="54" />
              <rect x="86" y="88" width="18" height="38" />
              <rect x="104" y="78" width="16" height="48" />
            </g>

            {/* Neon Signs & Windows */}
            <rect x="64" y="74" width="20" height="2" fill="#ff4d94" />
            <rect x="26" y="78" width="14" height="2" fill="#00f5d4" />
            <g fill="#ffd166">
              <rect x="4" y="96" width="3" height="3" />
              <rect x="12" y="96" width="3" height="3" />
              <rect x="28" y="84" width="3" height="3" />
              <rect x="36" y="92" width="3" height="3" />
              <rect x="66" y="82" width="3" height="3" />
              <rect x="74" y="82" width="3" height="3" />
              <rect x="74" y="90" width="3" height="3" />
              <rect x="90" y="94" width="3" height="3" />
              <rect x="108" y="86" width="3" height="3" />
            </g>
            <g fill="#00f5d4" className="window-flicker">
              <rect x="12" y="104" width="3" height="3" />
              <rect x="36" y="84" width="3" height="3" />
              <rect x="66" y="90" width="3" height="3" />
              <rect x="108" y="94" width="3" height="3" />
            </g>
            <rect x="59" y="34" width="2" height="2" fill="#ff4d94" className="beacon-blink" />

            {/* Neon Water / Horizon Reflection Strip */}
            <rect x="0" y="124" width="120" height="20" fill="#090b1d" />
            <rect x="0" y="124" width="120" height="2" fill="#00f5d4" opacity="0.65" />
            <g className="water-shimmer">
              <rect x="26" y="129" width="14" height="2" fill="#00f5d4" opacity="0.35" />
              <rect x="64" y="131" width="18" height="2" fill="#ff4d94" opacity="0.32" />
              <rect x="76" y="136" width="14" height="2" fill="#ffd166" opacity="0.35" />
              <rect x="10" y="135" width="12" height="2" fill="#ffd166" opacity="0.25" />
              <rect x="92" y="138" width="16" height="2" fill="#00f5d4" opacity="0.28" />
            </g>
          </svg>

          {photoUrl ? (
            <img className="portrait-img" src={photoUrl} alt={alt} />
          ) : (
            <button
              type="button"
              className="portrait-mascot-btn"
              onClick={cycleMood}
              aria-label={`Ganti ekspresi karakter (${mood.label})`}
              title="Klik untuk ganti pose karakter!"
            >
              <span className="hud-corner tl" aria-hidden="true" />
              <span className="hud-corner tr" aria-hidden="true" />
              <span className="hud-corner bl" aria-hidden="true" />
              <span className="hud-corner br" aria-hidden="true" />
              <span className="portrait-ground-glow" aria-hidden="true" />
              <img
                key={mood.sprite}
                src={mood.sprite}
                alt={`Karakter Ammar mode ${mood.label}`}
                className={`portrait-mascot-img ${mood.id === 'HYPE_MODE' ? 'is-hop' : ''}`}
              />
              <span className="portrait-hint pixel-badge badge-cyan">
                {mood.label} · klik ↻
              </span>
            </button>
          )}

          <div className="portrait-sheen" aria-hidden="true" />
        </div>

        <div className="portrait-caption">
          <span>CAM_01 // {photoUrl ? 'PHOTO_LIVE' : mood.id}</span>
          <span className="status-dot-text">● LIVE</span>
        </div>
      </div>
    </div>
  )
}
