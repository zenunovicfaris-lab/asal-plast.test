'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

const vrijednosti = [
  'Najkvalitetniji materijal',
  'Prilagođeni dizajn za svaki objekat',
  'Brza i profesionalna montaža',
  'Garancija na rad',
  'Jaka i stabilna konstrukcija',
  'Otpornost na klimatske uvjete',
]

export default function AboutSection() {
  return (
    <section
      id="o-nama"
      className="py-24 lg:py-36 overflow-hidden"
      style={{ background: '#FAFAF8' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          {/* ── Lijevo: tekst ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="accent-line" />
              <span className="section-label">O nama</span>
            </div>

            <h2 className="display-lg mb-6" style={{ color: '#1A1917' }}>
              Radovi koji stoje
              <br />
              <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>
                godinama.
              </em>
            </h2>

            <p
              className="text-base leading-8 mb-5"
              style={{ color: '#5A534A', fontFamily: 'var(--font-dm-sans)' }}
            >
              ASAL PLAST se bavi izradom i ugradnjom aluminijskih ograda,
              PVC stolarije, roletni i komarnika. Svaki projekat pristupamo
              individualno — od prvog mjerenja do finalne ugradnje i pregleda.
            </p>

            <p
              className="text-base leading-8 mb-10"
              style={{ color: '#5A534A', fontFamily: 'var(--font-dm-sans)' }}
            >
              Koristimo isključivo materijale provjerenih evropskih brendova
              — REHAU, Salamander, Schuco i VEKA — koji ispunjavaju najviše
              standarde energetske efikasnosti i trajnosti.
            </p>

            {/* Vrijednosti */}
            <ul className="flex flex-col gap-3 mb-10">
              {vrijednosti.map((v) => (
                <li
                  key={v}
                  className="flex items-center gap-4 text-sm py-2"
                  style={{
                    borderLeft: '2px solid var(--accent)',
                    paddingLeft: '1rem',
                    color: '#3A3530',
                    fontFamily: 'var(--font-dm-sans)',
                  }}
                >
                  {v}
                </li>
              ))}
            </ul>

            {/* CTA tel */}
            <a
              href="tel:+38761038789"
              className="inline-flex items-center gap-3 group"
              style={{ color: '#1A1917', fontFamily: 'var(--font-dm-sans)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1917')}
            >
              <div
                className="w-10 h-10 flex items-center justify-center transition-colors duration-300"
                style={{ border: '1px solid rgba(26,25,23,0.15)' }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(26,25,23,0.15)')}
              >
                <Phone size={15} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <p
                  className="text-xs tracking-[0.1em] uppercase mb-0.5"
                  style={{ color: 'var(--text-muted)', fontSize: '0.65rem', fontFamily: 'var(--font-dm-sans)' }}
                >
                  Pozovite nas
                </p>
                <p className="text-sm font-medium">061 038 789</p>
              </div>
            </a>
          </motion.div>

          {/* ── Desno: slike s overlap efektom ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative hidden lg:block"
            style={{ height: '560px' }}
          >
            {/* Slika u pozadini – desno gore */}
            <div
              className="absolute right-0 top-0 img-hover"
              style={{ width: '72%', height: '68%' }}
            >
              <img
                src="/images/Alu Ograde/ograda2.jpg"
                alt="Aluminijska ograda"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ display: 'block' }}
              />
            </div>

            {/* Slika u prvom planu – lijevo dolje */}
            <div
              className="absolute left-0 bottom-0 img-hover"
              style={{
                width: '66%',
                height: '60%',
                boxShadow: '0 24px 64px rgba(17,17,16,0.22)',
                outline: '4px solid #FAFAF8',
                outlineOffset: '-4px',
              }}
            >
              <img
                src="/images/Stolarija/stolarija3.jpg"
                alt="PVC stolarija"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ display: 'block' }}
              />
            </div>

            {/* Dekorativni accent blok */}
            <div
              className="absolute right-0 bottom-8"
              style={{
                width: '28%',
                height: '120px',
                background: 'var(--accent)',
                opacity: 0.12,
                zIndex: -1,
              }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
