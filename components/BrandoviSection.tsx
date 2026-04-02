'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const brendovi = [
  { naziv: 'REHAU', src: '/brendovi/REHAU.png' },
  { naziv: 'Salamander', src: '/brendovi/Salamander.png' },
  { naziv: 'Schuco', src: '/brendovi/Schuco.png' },
  { naziv: 'VEKA', src: '/brendovi/VEKA.png' },
]

function BrendCard({ naziv, src }: { naziv: string; src: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex items-center justify-center py-7 px-5 sm:py-8 sm:px-6 cursor-default transition-all duration-300"
      style={{
        background: '#ffffff',
        border: `1px solid ${hovered ? 'var(--accent)' : 'rgba(26,25,23,0.08)'}`,
        boxShadow: hovered ? '0 4px 24px rgba(192,164,107,0.12)' : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={src}
        alt={naziv}
        loading="lazy"
        className="max-h-9 sm:max-h-10 max-w-full object-contain transition-all duration-300"
        style={{
          display: 'block',
          filter: hovered ? 'grayscale(0) opacity(1)' : 'grayscale(1) opacity(0.5)',
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
        }}
      />
    </motion.div>
  )
}

export default function BrandoviSection() {
  return (
    <section
      className="py-14 lg:py-20"
      style={{
        background: '#F5F2EC',
        borderTop: '1px solid rgba(26,25,23,0.07)',
        borderBottom: '1px solid rgba(26,25,23,0.07)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-10"
        >
          <span className="accent-line" />
          <p
            style={{
              fontFamily: 'var(--font-cormorant)',
              color: '#5A534A',
              fontSize: '1.1rem',
              fontStyle: 'italic',
              fontWeight: 400,
            }}
          >
            Sistemi sa kojima radimo
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {brendovi.map((b) => (
            <BrendCard key={b.naziv} naziv={b.naziv} src={b.src} />
          ))}
        </div>

      </div>
    </section>
  )
}
