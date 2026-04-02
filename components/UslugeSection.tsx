'use client'

import { motion } from 'framer-motion'

const usluge = [
  {
    id: 'ograde',
    naziv: 'Aluminijske ograde',
    opis: 'Jaka i stabilna aluminijska konstrukcija, otporna na klimatske uvjete. Moderan izgled, dug vijek trajanja, prilagođeni dizajn za svaki objekat.',
    detalji: ['Prilagodljive dimenzije', 'Bez korozije', 'Krilne i klizne kapije'],
    slika: '/images/Alu Ograde/ograda3.jpg',
  },
  {
    id: 'roletne',
    naziv: 'Roletne',
    opis: 'Vanjske roletne za zaštitu od sunca i vremenskih uvjeta. Manualno ili električno upravljanje, termalna izolacija.',
    detalji: ['Električno i manualno', 'Termalna izolacija', 'Razni sistemi vođenja'],
    slika: '/images/Zebra zavjese/zavjesa2.jpg',
  },
  {
    id: 'stolarija',
    naziv: 'PVC stolarija',
    opis: 'Visokokvalitetna PVC stolarija od brendova REHAU, VEKA i Salamander. Energetska efikasnost, estetika i trajnost.',
    detalji: ['Višestruko ostakljenje', 'Termalna izolacija', 'Razni profili'],
    slika: '/images/Stolarija/stolarija4.jpg',
  },
  {
    id: 'komarnici',
    naziv: 'Komarnici',
    opis: 'Fiksirani i rolo komarnici po mjeri – brza ugradnja, kvalitetan materijal.',
    detalji: ['Po mjeri za svaki otvor', 'Razne boje i mreže', 'Brza ugradnja'],
    slika: '/images/Stolarija/komarnik.jpg',
  },
]

export default function UslugeSection() {
  return (
    <section
      id="usluge"
      className="py-24 lg:py-36 overflow-hidden"
      style={{ background: '#ffffff' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 lg:mb-20"
        >
          <div className="flex items-center gap-4 mb-5">
            <span className="accent-line" />
            <span className="section-label">Šta nudimo</span>
          </div>
          <h2 className="display-lg" style={{ color: '#1A1917' }}>
            Naše usluge
          </h2>
        </motion.div>

        {/* Paneli */}
        <div className="flex flex-col">
          {usluge.map((u, i) => {
            const slikaLijevo = i % 2 === 0
            return (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-2"
                style={{
                  borderTop: '1px solid rgba(26,25,23,0.08)',
                }}
              >
                {/* Slika */}
                <div
                  className={`relative overflow-hidden img-hover ${slikaLijevo ? 'lg:order-1' : 'lg:order-2'}`}
                  style={{ aspectRatio: '16/10', minHeight: '280px' }}
                >
                  <img
                    src={u.slika}
                    alt={u.naziv}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{ display: 'block' }}
                  />
                  {/* Broj indikator */}
                  <div
                    className="absolute top-5 left-5 w-8 h-8 flex items-center justify-center"
                    style={{
                      background: 'var(--bg-dark)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <span
                      className="text-xs font-light"
                      style={{ color: 'var(--accent)', fontFamily: 'var(--font-dm-sans)' }}
                    >
                      0{i + 1}
                    </span>
                  </div>
                </div>

                {/* Tekst */}
                <div
                  className={`flex flex-col justify-center px-8 py-12 lg:px-14 lg:py-16 ${slikaLijevo ? 'lg:order-2' : 'lg:order-1'}`}
                  style={{ background: i % 2 === 0 ? '#ffffff' : '#FAFAF8' }}
                >
                  <h3
                    className="mb-5"
                    style={{
                      fontFamily: 'var(--font-cormorant)',
                      fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
                      fontWeight: 300,
                      color: '#1A1917',
                      lineHeight: 1.15,
                    }}
                  >
                    {u.naziv}
                  </h3>
                  <p
                    className="text-base leading-8 mb-8"
                    style={{ color: '#5A534A', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {u.opis}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {u.detalji.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-3 text-sm"
                        style={{ color: '#3A3530', fontFamily: 'var(--font-dm-sans)' }}
                      >
                        <span
                          className="shrink-0 w-4 h-px"
                          style={{ background: 'var(--accent)', display: 'block' }}
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-10 lg:px-14 lg:py-12"
          style={{
            background: 'var(--bg-dark)',
            borderLeft: '3px solid var(--accent)',
          }}
        >
          <div>
            <p
              className="text-xl lg:text-2xl font-light mb-1"
              style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--text-light)' }}
            >
              Trebate ponudu?
            </p>
            <p
              className="text-sm"
              style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-dm-sans)' }}
            >
              Javite nam se — odgovaramo brzo.
            </p>
          </div>
          <a
            href="#kontakt"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="shrink-0 inline-flex items-center gap-2 px-8 py-4 text-sm tracking-[0.12em] uppercase transition-all duration-300"
            style={{
              background: 'var(--accent)',
              color: '#111110',
              fontFamily: 'var(--font-dm-sans)',
              fontWeight: 500,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-light)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--accent)')}
          >
            Kontaktirajte nas
          </a>
        </motion.div>

      </div>
    </section>
  )
}
