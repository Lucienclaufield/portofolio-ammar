import { useEffect, useRef, useState } from 'react'

const CARD_REACTIONS = [
  { sprite: './mascot/expr-surprised.png', text: 'Eh, kaget!' },
  { sprite: './mascot/expr-happy.png', text: 'Hehe, hai!' },
  { sprite: './mascot/thumbs.png', text: 'Mantap!' },
  { sprite: './mascot/expr-cool.png', text: 'Keren kan?' },
  { sprite: './mascot/expr-angry.png', text: 'Jangan dicolek!' },
  { sprite: './mascot/jump.png', text: 'Yeay!' },
]

export function CardMascot({
  sprite,
  label,
  tip,
  side = 'right',
  variant = 'peek',
}) {
  const [react, setReact] = useState(null)
  const [hopKey, setHopKey] = useState(0)
  const idxRef = useRef(0)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleClick = (e) => {
    e.stopPropagation()
    const next = CARD_REACTIONS[idxRef.current % CARD_REACTIONS.length]
    idxRef.current += 1
    setReact(next)
    setHopKey((k) => k + 1)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setReact(null), 2300)
  }

  const activeSprite = react?.sprite || sprite
  const bubbleText = react?.text || tip

  return (
    <div className={`card-mascot side-${side} var-${variant}`}>
      {react && (
        <span className="mini-bubble" role="status" aria-live="polite">
          {bubbleText}
        </span>
      )}
      <button
        type="button"
        className="card-mascot-btn"
        onClick={handleClick}
        aria-label={`Sapa maskot ${label}`}
        title={tip}
      >
        <img
          key={`${activeSprite}-${hopKey}`}
          src={activeSprite}
          alt=""
          className={`card-mascot-img ${react ? 'is-reacting' : ''}`}
          draggable={false}
        />
      </button>
    </div>
  )
}

const RUN_REACTIONS = [
  { sprite: './mascot/expr-surprised.png', text: 'Eh!? Ketangkep!' },
  { sprite: './mascot/expr-angry.png', text: 'Lagi ngebut nih!' },
  { sprite: './mascot/jump.png', text: 'Yuhuu! Makasih!' },
  { sprite: './mascot/thumbs.png', text: 'Semangat terus!' },
  { sprite: './mascot/expr-cool.png', text: 'Santai dulu bentar.' },
  { sprite: './mascot/expr-confused.png', text: 'Ada apa nih?' },
]

export function MascotRunner({ activeSection, fxEnabled, externalReaction }) {
  const [react, setReact] = useState(null)
  const [burstKey, setBurstKey] = useState(0)
  const [pausedByClick, setPausedByClick] = useState(false)
  const [facing, setFacing] = useState(1) // 1 = right, -1 = left
  const runnerRef = useRef(null)
  const posRef = useRef(0.12) // 0..1 across viewport width
  const dirRef = useRef(1)
  const reactIdxRef = useRef(0)
  const timerRef = useRef(0)

  const paused = !fxEnabled || pausedByClick

  // External reaction (e.g. copy email/phone, FX toggle)
  useEffect(() => {
    if (!externalReaction?.id) return
    const startId = window.setTimeout(() => {
      setReact(externalReaction)
      setPausedByClick(true)
      setBurstKey((k) => k + 1)
    }, 0)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setReact(null)
      setPausedByClick(false)
    }, 2600)
    return () => {
      window.clearTimeout(startId)
      window.clearTimeout(timerRef.current)
    }
  }, [externalReaction])

  // Smooth horizontal patrol loop (no React re-render per frame!)
  useEffect(() => {
    const el = runnerRef.current
    if (!el) return
    el.style.left = `${(posRef.current * 100).toFixed(2)}%`
    if (paused) return

    let rafId = 0
    let last = performance.now()
    const speed = 0.068 // fraction of track width per second

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      let next = posRef.current + dirRef.current * speed * dt
      if (next >= 0.94) {
        next = 0.94
        dirRef.current = -1
        setFacing(-1)
      } else if (next <= 0.02) {
        next = 0.02
        dirRef.current = 1
        setFacing(1)
      }
      posRef.current = next
      el.style.left = `${(next * 100).toFixed(2)}%`
      rafId = window.requestAnimationFrame(step)
    }
    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [paused])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleCatch = () => {
    const next = RUN_REACTIONS[reactIdxRef.current % RUN_REACTIONS.length]
    reactIdxRef.current += 1
    setReact(next)
    setPausedByClick(true)
    setBurstKey((k) => k + 1)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setReact(null)
      setPausedByClick(false)
    }, 2500)
  }

  const sprite = react
    ? react.sprite
    : !fxEnabled
      ? './mascot/expr-sleepy.png'
      : './mascot/run.png'

  const labelBySection = {
    profil: 'RUNNING',
    pendidikan: 'STUDY_RUN',
    pengalaman: 'QUEST_RUN',
    skill: 'SKILL_RUN',
    kontak: 'CALL_ME',
  }

  return (
    <div className="runner-track" aria-label="Maskot berlari interaktif">
      <div className="runner-rail" aria-hidden="true" />
      <div ref={runnerRef} className={`runner-actor ${paused ? 'is-stopped' : 'is-running'}`}>
        {react && (
          <div className="runner-bubble" role="status" aria-live="polite">
            <span className="mascot-tag">
              {labelBySection[activeSection] || 'HEY'}
            </span>
            <p>{react.text}</p>
          </div>
        )}

        <button
          type="button"
          className="runner-btn"
          onClick={handleCatch}
          aria-label="Tangkap maskot yang sedang berlari"
          title="Klik karakter untuk lihat reaksinya!"
        >
          {burstKey > 0 && react && (
            <span key={burstKey} className="runner-burst" aria-hidden="true" />
          )}
          <span className="runner-shadow" aria-hidden="true" />
          <img
            key={`${sprite}-${burstKey}`}
            src={sprite}
            alt=""
            className={`runner-sprite ${react ? 'is-reacting' : !fxEnabled ? 'is-sleep' : 'is-stride'}`}
            style={{
              transform: sprite === './mascot/run.png' && facing === -1 ? 'scaleX(-1)' : undefined,
            }}
            draggable={false}
          />
        </button>
      </div>
    </div>
  )
}
