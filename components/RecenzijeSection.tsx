'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const recenzije = [
  {
    ime: 'Facebook korisnik',
    tekst: 'Sve preporuke za ovu ekipu.',
    zvjezdice: 5,
    izvor: 'Facebook recenzija',
    usluga: '',
  },
  {
    ime: 'Facebook korisnik',
    tekst: 'Divni momci, nekoliko puta smo se susretali, sve pohvale za cijelu ekipu.',
    zvjezdice: 5,
    izvor: 'Facebook recenzija',
    usluga: '',
  },
  {
    ime: 'Amela K.',
    tekst: 'Ugradili su nam PVC prozore u cijeloj kući. Sve urađeno precizno, majstori su tačni i profesionalni. Toplo preporučujem svima koji traže kvalitetnu stolariju.',
    zvjezdice: 5,
    izvor: 'Google recenzija',
    usluga: 'PVC stolarija',
  },
  {
    ime: 'Emir H.',
    tekst: 'Ograda je ispala odlično — solidna, estetski lijepa i točno prema dogovoru. Ekipa zna šta radi i drži se rokova. Sarađivat ćemo i na sljedećem projektu.',
    zvjezdice: 5,
    izvor: 'Google recenzija',
    usluga: 'Aluminijske ograde',
  },
  {
    ime: 'Maja S.',
    tekst: 'Roletne i komarnici ugrađeni za jedan dan, bez muke i nereda. Mjere su savršene. Preporučujem svima — usluga od prvog kontakta do ugradnje bila je besprijekorna.',
    zvjezdice: 5,
    izvor: 'Google recenzija',
    usluga: 'Roletne i komarnici',
  },
]

const VISIBLE = 3
const AUTOPLAY_MS = 5000

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} style={{ color: 'var(--accent)', fill: 'var(--accent)' }} />
      ))}
    </div>
  )
}

export default function RecenzijeSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [direction, setDirection] = useState<1 | -1>(1)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const total = recenzije.length

  const go = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir)
      setActive((a) => (a + dir + total) % total)
    },
    [total]
  )

  // Autoplay
  useEffect(() => {
    if (paused) return
    timerRef.current = setTimeout(() => go(1), AUTOPLAY_MS)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [active, paused, go])

  // Desktop: 3 vidljive kartice — indices
  const visibleIndices = Array.from({ length: VISIBLE }, (_, i) => (active + i) % total)

  const slideVariants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40 }),
  }

  return (
    <section
      id="recenzije"
      className="py-24 lg:py-36"
      style={{ background: '#FAFAF8' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="accent-line" />
              <span className="section-label">Recenzije</span>
            </div>
            <h2 className="display-lg" style={{ color: '#1A1917' }}>
              Šta kažu naši
              <br />
              <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>klijenti.</em>
            </h2>
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => go(-1)}
              className="w-11 h-11 flex items-center justify-center transition-all duration-250"
              style={{ border: '1px solid rgba(26,25,23,0.15)', color: '#5A534A' }}
              aria-label="Prethodna recenzija"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(26,25,23,0.15)'
                e.currentTarget.style.color = '#5A534A'
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              className="w-11 h-11 flex items-center justify-center transition-all duration-250"
              style={{ border: '1px solid rgba(26,25,23,0.15)', color: '#5A534A' }}
              aria-label="Sljedeća recenzija"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(26,25,23,0.15)'
                e.currentTarget.style.color = '#5A534A'
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* ── Desktop carousel: 3 kartice ── */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-5 overflow-hidden">
          <AnimatePresence mode="popLayout" custom={direction}>
            {visibleIndices.map((idx) => {
              const r = recenzije[idx]
              return (
                <motion.div
                  key={`${idx}-${active}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="flex flex-col gap-5 p-8"
                  style={{ border: '1px solid rgba(26,25,23,0.08)', background: '#ffffff' }}
                >
                  <StarRow count={r.zvjezdice} />
                  <p
                    className="flex-1 leading-8"
                    style={{
                      fontFamily: 'var(--font-cormorant)',
                      fontSize: '1.15rem',
                      fontStyle: 'italic',
                      color: '#3A3530',
                    }}
                  >
                    &ldquo;{r.tekst}&rdquo;
                  </p>
                  <div
                    className="flex items-center justify-between pt-4"
                    style={{ borderTop: '1px solid rgba(26,25,23,0.07)' }}
                  >
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#1A1917', fontFamily: 'var(--font-dm-sans)' }}>
                        {r.ime}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: '#A09888', fontFamily: 'var(--font-dm-sans)' }}>
                        {r.izvor}
                      </p>
                    </div>
                    {r.usluga && (
                      <span
                        className="text-xs tracking-[0.1em] uppercase px-3 py-1"
                        style={{
                          border: '1px solid rgba(192,164,107,0.3)',
                          color: 'var(--accent)',
                          fontFamily: 'var(--font-dm-sans)',
                        }}
                      >
                        {r.usluga}
                      </span>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* ── Mobile carousel: 1 kartica + swipe ── */}
        <div
          className="lg:hidden overflow-hidden"
          onTouchStart={(e) => {
            const x = e.touches[0].clientX
            const onEnd = (ev: TouchEvent) => {
              const dx = ev.changedTouches[0].clientX - x
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
              document.removeEventListener('touchend', onEnd)
            }
            document.addEventListener('touchend', onEnd)
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: 'easeOut' }}
              className="flex flex-col gap-5 p-7"
              style={{ border: '1px solid rgba(26,25,23,0.08)', background: '#ffffff' }}
            >
              <StarRow count={recenzije[active].zvjezdice} />
              <p
                className="leading-8"
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1.15rem',
                  fontStyle: 'italic',
                  color: '#3A3530',
                }}
              >
                &ldquo;{recenzije[active].tekst}&rdquo;
              </p>
              <div
                className="flex items-center justify-between pt-4"
                style={{ borderTop: '1px solid rgba(26,25,23,0.07)' }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: '#1A1917', fontFamily: 'var(--font-dm-sans)' }}>
                    {recenzije[active].ime}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: '#A09888', fontFamily: 'var(--font-dm-sans)' }}>
                    {recenzije[active].izvor}
                  </p>
                </div>
                {recenzije[active].usluga && (
                  <span
                    className="text-xs tracking-[0.1em] uppercase px-3 py-1"
                    style={{
                      border: '1px solid rgba(192,164,107,0.3)',
                      color: 'var(--accent)',
                      fontFamily: 'var(--font-dm-sans)',
                    }}
                  >
                    {recenzije[active].usluga}
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {recenzije.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                className="transition-all duration-300"
                style={{
                  width: i === active ? '24px' : '6px',
                  height: '6px',
                  background: i === active ? 'var(--accent)' : 'rgba(26,25,23,0.2)',
                  borderRadius: '3px',
                }}
                aria-label={`Recenzija ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Progress dots desktop */}
        <div className="hidden lg:flex justify-center gap-2 mt-8">
          {recenzije.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
              className="transition-all duration-300"
              style={{
                width: i === active ? '24px' : '6px',
                height: '6px',
                background: i === active ? 'var(--accent)' : 'rgba(26,25,23,0.18)',
                borderRadius: '3px',
              }}
              aria-label={`Recenzija ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
