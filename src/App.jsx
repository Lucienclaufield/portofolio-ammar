import { useEffect, useRef, useState } from 'react'
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
  STATS,
} from './data/portfolio'
import { PixelCityBackdrop, ProfileFrameBackground } from './components/PixelCity'
import { CardMascot, MascotRunner } from './components/MascotCompanion'

const EXP_FILTERS = ['Semua', 'Magang IT', 'Organisasi']
const NAV_ITEMS = [
  ['profil', 'Profil'],
  ['pendidikan', 'Pendidikan'],
  ['pengalaman', 'Pengalaman'],
  ['skill', 'Skill'],
  ['kontak', 'Kontak'],
]

function onCardSpotlight(e) {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`)
  el.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`)
}

export default function App() {
  const [filter, setFilter] = useState('Semua')
  const [expandedId, setExpandedId] = useState('maybank-2')
  const [activeSection, setActiveSection] = useState('profil')
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [reaction, setReaction] = useState(null)
  const [fxEnabled, setFxEnabled] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const toastTimer = useRef(0)
  const reactionSeq = useRef(0)

  const triggerReaction = (sprite, label, text) => {
    reactionSeq.current += 1
    setReaction({ id: reactionSeq.current, sprite, label, text })
  }

  const visibleExperiences =
    filter === 'Semua'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === filter)

  // Scroll parallax + top neon progress bar via CSS variables (no re-renders)
  useEffect(() => {
    let rafId = 0
    const updateScroll = () => {
      const y = window.scrollY
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      document.documentElement.style.setProperty('--scroll', `${y}px`)
      document.documentElement.style.setProperty('--progress', `${Math.min(1, y / max)}`)
      rafId = 0
    }
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll)
    }
    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Active nav highlight & staggered scroll reveal
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.14 },
    )
    revealEls.forEach((el) => revealObserver.observe(el))

    const sectionEls = NAV_ITEMS.map(([id]) => document.getElementById(id)).filter(Boolean)
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] },
    )
    sectionEls.forEach((el) => sectionObserver.observe(el))

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [filter])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  async function copyText(label, value) {
    try {
      await navigator.clipboard.writeText(value)
      setToast(`${label} disalin ke clipboard`)
      triggerReaction('./mascot/thumbs.png', 'COPIED!', `${label} tersalin! Ditunggu kabarnya!`)
    } catch {
      setToast(`Gagal menyalin ${label.toLowerCase()}`)
    }
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2400)
  }

  return (
    <div className="app-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <PixelCityBackdrop fxEnabled={fxEnabled} />

      <header className="navbar">
        <div className="nav-inner">
          <a href="#profil" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>
              AMMAR<span className="brand-accent">.DEV</span>
            </span>
          </a>

          <div className="nav-right">
            <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navigasi utama">
              {NAV_ITEMS.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={activeSection === id ? 'active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className={`fx-toggle ${fxEnabled ? '' : 'off'}`}
              aria-label="Toggle efek animasi latar"
              aria-pressed={fxEnabled}
              onClick={() => {
                const next = !fxEnabled
                setFxEnabled(next)
                if (next) {
                  triggerReaction('./mascot/umbrella.png', 'RAIN_ON', 'Hujan neon aktif — pakai payung!')
                } else {
                  triggerReaction('./mascot/music.png', 'CALM_MODE', 'Mode tenang aktif ♪')
                }
              }}
            >
              FX:{fxEnabled ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigasi"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'TUTUP' : 'MENU'}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Cinematic Hero */}
        <section id="profil" className="hero">
          <div>
            <div className="hero-badges hero-anim" style={{ '--d': '0.05s' }}>
              <span className="pixel-badge badge-cyan">● ONLINE // {PROFILE.cityShort}</span>
              <span className="pixel-badge badge-amber">JAYABAYA · SI</span>
            </div>

            <p className="hero-eyebrow hero-anim" style={{ '--d': '0.14s' }}>
              &gt; PORTOFOLIO_2026
            </p>
            <h1 className="hero-anim" style={{ '--d': '0.22s' }}>
              {PROFILE.name}
            </h1>
            <p className="hero-role hero-anim" style={{ '--d': '0.32s' }}>
              {PROFILE.role}
            </p>
            <p className="hero-summary hero-anim" style={{ '--d': '0.4s' }}>
              {PROFILE.summary}
            </p>

            <div className="hero-actions hero-anim" style={{ '--d': '0.48s' }}>
              <a href="#kontak" className="pixel-btn">
                Hubungi Saya
              </a>
              <a href="#pengalaman" className="pixel-btn pixel-btn-ghost">
                Jelajahi Pengalaman
              </a>
            </div>

            <div className="stats-row hero-anim" style={{ '--d': '0.58s' }}>
              {STATS.map((stat) => (
                <div key={stat.label} className="stat-box">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-anim" style={{ '--d': '0.3s' }}>
            <ProfileFrameBackground
              photoUrl={PROFILE.photoUrl}
              alt={`Foto profil ${PROFILE.name}`}
            />
          </div>
        </section>

        {/* Pendidikan Bento Grid */}
        <section id="pendidikan" className="section">
          <div className="section-header reveal">
            <div>
              <span className="section-kicker">// CHAPTER_01</span>
              <h2>Pendidikan &amp; Sertifikasi</h2>
            </div>
          </div>

          <div className="bento-edu">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.id}
                style={{ '--d': `${idx * 0.1}s` }}
                className="card-slot reveal"
              >
                <CardMascot
                  sprite={edu.status === 'active' ? './mascot/laptop.png' : './mascot/expr-happy.png'}
                  label={edu.school}
                  tip={edu.status === 'active' ? 'Lagi kuliah Sistem Informasi!' : 'Lulusan Manajemen Perkantoran · 85,70'}
                  side={idx === 0 ? 'right' : 'right'}
                  variant={edu.status === 'active' ? 'sit' : 'head'}
                />
                <article
                  onMouseMove={onCardSpotlight}
                  className={`glass-card ${edu.status === 'active' ? 'edu-featured' : ''}`}
                >
                  <div className="card-top">
                    <div>
                      <h3 className="card-title">{edu.school}</h3>
                      <p className="card-sub">{edu.program}</p>
                    </div>
                    <span
                      className={`pixel-badge ${
                        edu.status === 'active' ? 'badge-cyan' : 'badge-amber'
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p className="card-meta">{edu.location}</p>

                  {edu.gpa && (
                    <div className="edu-gpa-bar">
                      <div className="gpa-head">
                        <span>Nilai Rata-Rata</span>
                        <strong>{edu.gpa} / 100</strong>
                      </div>
                      <div className="gpa-track" aria-hidden="true">
                        <div className="gpa-fill" />
                      </div>
                    </div>
                  )}

                  <ul className="pixel-list single-col">
                    {edu.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}

            <div className="card-slot cert-banner-slot reveal" style={{ '--d': '0.18s' }}>
              <CardMascot
                sprite="./mascot/expr-cool.png"
                label="Sertifikasi Maybank"
                tip="Certified IT Operational!"
                side="right"
                variant="head"
              />
              <article
                onMouseMove={onCardSpotlight}
                className="glass-card cert-banner"
              >
                <div className="card-top">
                  <div>
                    <span className="section-kicker">// CERT_UNLOCKED</span>
                    <h3 className="card-title">{CERTIFICATIONS[0].title}</h3>
                    <p className="card-sub">{CERTIFICATIONS[0].issuer}</p>
                  </div>
                  <span className="pixel-badge badge-pink">SERTIFIKASI</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Pengalaman Interactive Timeline */}
        <section id="pengalaman" className="section">
          <div className="section-header reveal">
            <div>
              <span className="section-kicker">// CHAPTER_02</span>
              <h2>Pengalaman &amp; Organisasi</h2>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter pengalaman">
              {EXP_FILTERS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  className={`tab-btn ${filter === tab ? 'active' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="timeline">
            {visibleExperiences.map((exp, idx) => {
              const isOpen = expandedId === exp.id
              const expMascots = {
                'maybank-2': { sprite: './mascot/holo.png', tip: 'IT Ops periode 2!', variant: 'sit' },
                'maybank-1': { sprite: './mascot/think.png', tip: 'IT Ops periode 1!', variant: 'stand' },
                'duta-lingkungan': { sprite: './mascot/crossed.png', tip: 'Aman terkendali!', variant: 'stand' },
              }
              const mascot = expMascots[exp.id] || {
                sprite: './mascot/expr-happy.png',
                tip: 'Klik untuk lihat reaksi!',
                variant: 'head',
              }
              return (
                <div
                  key={exp.id}
                  style={{ '--d': `${idx * 0.08}s` }}
                  className="timeline-item reveal"
                >
                  <span
                    className={`timeline-node ${exp.category === 'Organisasi' ? 'org' : ''}`}
                    aria-hidden="true"
                  />
                  <div className="card-slot">
                    <CardMascot
                      sprite={mascot.sprite}
                      label={exp.org}
                      tip={mascot.tip}
                      side="right"
                      variant={mascot.variant}
                    />
                    <article className="glass-card" onMouseMove={onCardSpotlight}>
                    <button
                      type="button"
                      className="timeline-header-btn"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                    >
                      <div>
                        <h3 className="card-title">{exp.org}</h3>
                        <p className="card-sub">{exp.role}</p>
                        <p className="card-meta" style={{ marginBottom: 0, marginTop: 6 }}>
                          {exp.category} · {exp.location}
                        </p>
                      </div>

                      <div className="timeline-right">
                        <span
                          className={`pixel-badge ${
                            exp.category === 'Magang IT' ? 'badge-cyan' : 'badge-pink'
                          }`}
                        >
                          {exp.period}
                        </span>
                        <span className="expand-hint">
                          {isOpen ? 'Tutup −' : `Detail (${exp.tasks.length}) +`}
                        </span>
                      </div>
                    </button>

                    <div className={`accordion-body ${isOpen ? 'open' : ''}`}>
                      <div className="accordion-inner">
                        <div className="accordion-content">
                          <ul className="pixel-list">
                            {exp.tasks.map((task) => (
                              <li key={task}>{task}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    </article>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Skill */}
        <section id="skill" className="section">
          <div className="section-header reveal">
            <div>
              <span className="section-kicker">// CHAPTER_03</span>
              <h2>Kemampuan &amp; Bahasa</h2>
            </div>
          </div>

          <div className="three-col">
            {SKILL_GROUPS.map((group, idx) => {
              const skillMascots = {
                it: { sprite: './mascot/point.png', tip: 'Hardware & Jaringan!', variant: 'stand' },
                office: { sprite: './mascot/sit-chill.png', tip: 'Administrasi rapi & teliti!', variant: 'sit' },
                lang: { sprite: './mascot/expr-surprised.png', tip: 'Bahasa Indonesia Native!', variant: 'head' },
              }
              const mascot = skillMascots[group.id] || {
                sprite: './mascot/expr-happy.png',
                tip: 'Skill aktif!',
                variant: 'head',
              }
              return (
                <div
                  key={group.id}
                  style={{ '--d': `${idx * 0.09}s` }}
                  className="card-slot reveal"
                >
                  <CardMascot
                    sprite={mascot.sprite}
                    label={group.title}
                    tip={mascot.tip}
                    side="right"
                    variant={mascot.variant}
                  />
                  <article
                    onMouseMove={onCardSpotlight}
                    className={`glass-card accent-${group.accent}`}
                  >
                    <h3 className="card-title">{group.title}</h3>
                    <div className="chip-list">
                      {group.items.map((item) => (
                        <span key={item} className="skill-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              )
            })}
          </div>
        </section>

        {/* Contact CTA */}
        <section id="kontak" className="section">
          <div className="card-slot reveal">
            <CardMascot
              sprite="./mascot/peek.png"
              label="Kontak"
              tip="Klik aku atau hubungi Ammar!"
              side="right"
              variant="peek"
            />
            <div
              className="glass-card contact-hero"
              onMouseMove={onCardSpotlight}
            >
            <div className="contact-top">
              <span className="section-kicker">// CHAPTER_04</span>
              <h2>Mari Terhubung</h2>
              <p>
                Terbuka untuk peluang magang, proyek kolaborasi, maupun posisi di bidang
                IT Operational dan administrasi perkantoran.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-box">
                <span className="contact-label">EMAIL</span>
                <span className="contact-value">{PROFILE.email}</span>
                <div className="contact-actions">
                  <a className="mini-btn" href={`mailto:${PROFILE.email}`}>
                    Kirim Email
                  </a>
                  <button
                    type="button"
                    className="mini-btn"
                    onClick={() => copyText('Email', PROFILE.email)}
                  >
                    Salin
                  </button>
                </div>
              </div>

              <div className="contact-box">
                <span className="contact-label">TELEPON / WA</span>
                <span className="contact-value">{PROFILE.phone}</span>
                <div className="contact-actions">
                  <a
                    className="mini-btn"
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    className="mini-btn"
                    onClick={() => copyText('Nomor telepon', PROFILE.phone)}
                  >
                    Salin
                  </button>
                </div>
              </div>

              <div className="contact-box">
                <span className="contact-label">DOMISILI</span>
                <span className="contact-value">{PROFILE.location}</span>
              </div>
            </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 {PROFILE.name}</span>
          <span>Pixel Night City · React + Vite</span>
        </footer>
      </main>

      <MascotRunner
        activeSection={activeSection}
        fxEnabled={fxEnabled}
        externalReaction={reaction}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          ✓ {toast}
        </div>
      )}
    </div>
  )
}
