'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import projekti, { type Projekt } from '@/lib/projekti'

/* ─── Lightbox ─────────────────────────────────────────────── */
interface LightboxState {
  projekt: Projekt
  index: number
}

function Lightbox({ state, onClose }: { state: LightboxState; onClose: () => void }) {
  const { projekt } = state
  const [current, setCurrent] = useState(state.index)
  const total = projekt.slike.length

  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total])
  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total])

  // Keyboard + scroll lock
  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    // Kompenzacija za scrollbar širinu da ne skače layout
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, prev, next])

  // Touch swipe — useRef da ne resetuje pri re-renderu
  const touchStartX = useRef(0)

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 40) { if (dx < 0) next(); else prev() }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex flex-col"
      style={{ background: 'rgba(10,10,10,0.97)' }}
      onClick={onClose}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 sm:px-6 py-4 shrink-0"
        style={{ borderBottom: '1px solid rgba(192,164,107,0.1)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span
            className="text-xs tracking-[0.14em] uppercase"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-dm-sans)' }}
          >
            {projekt.kategorija}
          </span>
          <p
            className="text-sm mt-0.5 hidden sm:block"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-dm-sans)' }}
          >
            {projekt.naziv}
          </p>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <span
            className="text-xs"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-dm-sans)' }}
          >
            {current + 1} / {total}
          </span>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center transition-colors duration-200"
            style={{ border: '1px solid rgba(192,164,107,0.2)', color: 'var(--text-muted)' }}
            aria-label="Zatvori galeriju"
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(192,164,107,0.2)')}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Glavna slika */}
      <div
        className="flex-1 flex items-center justify-center relative min-h-0 px-12 sm:px-16 py-4"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={prev}
          className="absolute left-2 sm:left-4 lg:left-6 z-10 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-all duration-200"
          style={{ border: '1px solid rgba(192,164,107,0.2)', color: 'var(--text-muted)' }}
          aria-label="Prethodna slika"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent)'
            e.currentTarget.style.color = 'var(--accent)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(192,164,107,0.2)'
            e.currentTarget.style.color = 'var(--text-muted)'
          }}
        >
          <ChevronLeft size={18} />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={projekt.slike[current]}
            alt={`${projekt.naziv} – slika ${current + 1}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28 }}
            className="max-w-full max-h-full object-contain select-none"
            style={{ maxHeight: 'calc(100vh - 200px)' }}
            draggable={false}
          />
        </AnimatePresence>

        <button
          onClick={next}
          className="absolute right-2 sm:right-4 lg:right-6 z-10 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-all duration-200"
          style={{ border: '1px solid rgba(192,164,107,0.2)', color: 'var(--text-muted)' }}
          aria-label="Sljedeća slika"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent)'
            e.currentTarget.style.color = 'var(--accent)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(192,164,107,0.2)'
            e.currentTarget.style.color = 'var(--text-muted)'
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Thumbnail strip */}
      <div
        className="shrink-0 flex items-center gap-2 px-4 sm:px-6 py-3 overflow-x-auto"
        style={{ borderTop: '1px solid rgba(192,164,107,0.1)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {projekt.slike.map((src, i) => (
          <button
            key={src}
            onClick={() => setCurrent(i)}
            className="shrink-0 transition-all duration-200"
            style={{
              width: '52px',
              height: '38px',
              outline: i === current ? '2px solid var(--accent)' : '2px solid transparent',
              outlineOffset: '2px',
              opacity: i === current ? 1 : 0.42,
            }}
            aria-label={`Slika ${i + 1}`}
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              style={{ display: 'block' }}
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

/* ─── Grid kartica ──────────────────────────────────────────── */
function GridCard({
  projekt,
  span,
  delay,
  onOpen,
}: {
  projekt: Projekt
  span: 'wide' | 'narrow'
  delay: number
  onOpen: () => void
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay, ease: 'easeOut' }}
      className={`relative cursor-pointer group overflow-hidden col-span-1 ${span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'}`}
      style={{ aspectRatio: span === 'wide' ? '16/9' : '4/5' }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      aria-label={`Otvori galeriju: ${projekt.naziv}`}
    >
      <img
        src={projekt.cover}
        alt={projekt.naziv}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        style={{ display: 'block' }}
      />

      {/* Accent top line on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100"
        style={{ background: 'var(--accent)', zIndex: 3 }}
      />

      {/* Gradient overlay — uvijek vidljiv za čitljivost teksta */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(17,17,16,0.9) 0%, rgba(17,17,16,0.2) 50%, transparent 100%)',
          zIndex: 2,
        }}
      />

      {/* Hover tamni overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ background: 'rgba(17,17,16,0.22)', zIndex: 2 }}
      />

      {/* Tekst */}
      <div
        className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-7 flex flex-col gap-1.5"
        style={{ zIndex: 4 }}
      >
        <span
          className="text-xs tracking-[0.14em] uppercase"
          style={{ color: 'var(--accent)', fontFamily: 'var(--font-dm-sans)' }}
        >
          {projekt.kategorija}
        </span>
        <h3
          className="font-light leading-tight"
          style={{
            fontFamily: 'var(--font-cormorant)',
            color: 'var(--text-light)',
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
          }}
        >
          {projekt.naziv}
        </h3>
        <p
          className="text-xs leading-5 max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-0.5"
          style={{ color: 'rgba(245,242,236,0.65)', fontFamily: 'var(--font-dm-sans)' }}
        >
          {projekt.opis}
        </p>
      </div>

      {/* + indikator */}
      <div
        className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
        style={{ border: '1px solid rgba(245,242,236,0.3)', zIndex: 4 }}
      >
        <span style={{ color: 'var(--text-light)', fontSize: '1.1rem', lineHeight: 1 }}>+</span>
      </div>
    </motion.article>
  )
}

/* ─── Main section ──────────────────────────────────────────── */
export default function RadoviSection() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const openLightbox = (projekt: Projekt, index = 0) => setLightbox({ projekt, index })

  const [p0, p1, p2, p3] = projekti

  return (
    <section
      id="radovi"
      className="py-24 lg:py-36 noise-overlay"
      style={{ background: 'var(--bg-dark)' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-10 lg:mb-14"
        >
          <div className="flex items-center gap-4 mb-5">
            <span className="accent-line" />
            <span className="section-label">Naši radovi</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="display-lg" style={{ color: 'var(--text-light)' }}>
              Projekti koji govore
              <br />
              <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>sami za sebe.</em>
            </h2>
            <p
              className="text-sm leading-7 max-w-xs"
              style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-dm-sans)' }}
            >
              Kliknite na projekat za galeriju svih fotografija.
            </p>
          </div>
        </motion.div>

        {/* Grid — mobile: 1 col, desktop: 3 col asimetrično */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
          {p0 && <GridCard projekt={p0} span="wide" delay={0} onOpen={() => openLightbox(p0)} />}
          {p1 && <GridCard projekt={p1} span="narrow" delay={0.08} onOpen={() => openLightbox(p1)} />}
          {p2 && <GridCard projekt={p2} span="narrow" delay={0.12} onOpen={() => openLightbox(p2)} />}
          {p3 && <GridCard projekt={p3} span="wide" delay={0.16} onOpen={() => openLightbox(p3)} />}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && <Lightbox state={lightbox} onClose={() => setLightbox(null)} />}
      </AnimatePresence>
    </section>
  )
}
