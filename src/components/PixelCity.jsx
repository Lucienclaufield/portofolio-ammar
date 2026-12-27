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
