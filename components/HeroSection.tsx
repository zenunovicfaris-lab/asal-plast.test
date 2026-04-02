'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { Phone, ChevronDown } from 'lucide-react'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: 'easeOut' },
  }),
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Parallax — video pomak max 20% da ne izlazi iz overflow:hidden okvira
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const scrollToRadovi = () => {
    document.querySelector('#radovi')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="pocetna"
      className="relative flex flex-col justify-center overflow-hidden"
      style={{
        background: 'var(--bg-dark)',
        height: '100svh',
        minHeight: '640px',
      }}
    >
      {/* ── Video s parallaxom ── */}
      <motion.div
        style={{ y: videoY }}
        className="absolute inset-0"
        aria-hidden
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ opacity: 0.38 }}
        >
          <source src="/video/hero-video.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ── Gradient overlays ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(17,17,16,0.92) 0%, rgba(17,17,16,0.5) 55%, rgba(17,17,16,0.2) 100%)',
          zIndex: 1,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(17,17,16,0.4) 0%, transparent 40%, rgba(17,17,16,0.88) 100%)',
          zIndex: 1,
        }}
      />

      {/* ── Sadržaj ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-24">
        {/* Label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.2}
          className="flex items-center gap-3 mb-6 sm:mb-7"
        >
          <span className="accent-line" />
          <span className="section-label">Sarajevo · Bosna i Hercegovina</span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.42}
          className="max-w-3xl"
          style={{
            color: 'var(--text-light)',
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(2.4rem, 7vw, 7rem)',
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          Ograde i stolarija
          <br />
          <em style={{ color: 'var(--accent)', fontStyle: 'italic', fontWeight: 300 }}>
            koje traju.
          </em>
        </motion.h1>

        {/* Podnaslov */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.62}
          className="mt-5 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed"
          style={{
            color: 'rgba(245, 242, 236, 0.58)',
            fontFamily: 'var(--font-dm-sans)',
          }}
        >
          Specijalizirani smo za aluminijske ograde, roletne, PVC stolariju i
          komarnik. Mjerenje – izrada – montaža – garancija na rad.

        </motion.p>

        {/* CTA dugmad */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.8}
          className="flex flex-col sm:flex-row gap-3 mt-8 sm:mt-10"
        >
          <a
            href="#kontakt"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm tracking-[0.12em] uppercase transition-all duration-300"
            style={{
              background: 'var(--accent)',
              color: '#111110',
              fontFamily: 'var(--font-dm-sans)',
              fontWeight: 500,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-light)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--accent)')}
          >
            Zatražite ponudu
          </a>
          <a
            href="#radovi"
            onClick={(e) => {
              e.preventDefault()
              scrollToRadovi()
            }}
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm tracking-[0.12em] uppercase border transition-all duration-300"
            style={{
              borderColor: 'rgba(245,242,236,0.22)',
              color: 'rgba(245,242,236,0.72)',
              fontFamily: 'var(--font-dm-sans)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(245,242,236,0.22)'
              e.currentTarget.style.color = 'rgba(245,242,236,0.72)'
            }}
          >
            Pogledajte radove
          </a>
        </motion.div>
      </div>

      {/* ── Bottom info bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1 }}
        className="absolute bottom-0 left-0 right-0 z-10"
        style={{ borderTop: '1px solid rgba(192,164,107,0.14)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center gap-x-6 gap-y-1.5 justify-between">
          {/* Telefon */}
          <a
            href="tel:+38761038789"
            className="flex items-center gap-2 transition-colors duration-200"
            style={{ color: 'rgba(245,242,236,0.55)', fontFamily: 'var(--font-dm-sans)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,242,236,0.55)')}
          >
            <Phone size={11} />
            <span className="text-xs tracking-wider">061 038 789</span>
          </a>

          {/* Brendovi */}
          <div className="hidden sm:flex items-center gap-4">
            {['REHAU', 'Salamander', 'Schuco', 'VEKA'].map((b) => (
              <span
                key={b}
                className="text-xs tracking-[0.15em] uppercase"
                style={{ color: 'rgba(245,242,236,0.25)', fontFamily: 'var(--font-dm-sans)' }}
              >
                {b}
              </span>
            ))}
          </div>

          {/* Garancija */}
          <span
            className="text-xs tracking-wider hidden md:inline"
            style={{ color: 'rgba(245,242,236,0.32)', fontFamily: 'var(--font-dm-sans)' }}
          >
            Garancija na svaki rad
          </span>
        </div>
      </motion.div>

      {/* ── Scroll indikator (samo desktop) ── */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={scrollToRadovi}
        aria-label="Scroll prema radovima"
        className="absolute right-8 bottom-16 z-10 flex-col items-center gap-2 hidden lg:flex"
      >
        <span
          className="text-xs tracking-[0.15em] uppercase"
          style={{ color: 'rgba(245,242,236,0.3)', fontFamily: 'var(--font-dm-sans)' }}
        >
          Scroll
        </span>
        <ChevronDown
          size={16}
          className="animate-bounce"
          style={{ color: 'var(--accent)' }}
        />
      </motion.button>
    </section>
  )
}
