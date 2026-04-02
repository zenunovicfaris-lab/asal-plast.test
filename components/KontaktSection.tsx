'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, ExternalLink, Send } from 'lucide-react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  imePrezime: string
  telefon: string
  usluga: string
  napomena: string
}

const usluge = [
  { value: '', label: 'Odaberite uslugu' },
  { value: 'ograde', label: 'Aluminijske ograde' },
  { value: 'roletne', label: 'Roletne' },
  { value: 'stolarija', label: 'PVC stolarija' },
  { value: 'komarnici', label: 'Komarnici' },
  { value: 'ostalo', label: 'Ostalo' },
]

const inputBase: React.CSSProperties = {
  borderBottom: '1px solid rgba(26,25,23,0.18)',
  color: '#1A1917',
  fontFamily: 'var(--font-dm-sans)',
  background: 'transparent',
  width: '100%',
  padding: '0.75rem 0',
  fontSize: '0.9rem',
  outline: 'none',
  borderTop: 'none',
  borderLeft: 'none',
  borderRight: 'none',
  borderRadius: 0,
  transition: 'border-color 0.25s',
}

export default function KontaktSection() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState<FormData>({
    imePrezime: '',
    telefon: '',
    usluga: '',
    napomena: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderBottomColor = 'var(--accent)'
  }
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderBottomColor = 'rgba(26,25,23,0.18)'
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setFormState('success')
        setForm({ imePrezime: '', telefon: '', usluga: '', napomena: '' })
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  return (
    <section
      id="kontakt"
      className="py-24 lg:py-36"
      style={{ background: '#ffffff' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">

          {/* ── Lijevo: forma ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="accent-line" />
              <span className="section-label">Kontakt</span>
            </div>
            <h2 className="display-lg mb-2" style={{ color: '#1A1917' }}>
              Zatražite ponudu
            </h2>
            <p
              className="mb-10 text-base"
              style={{ color: '#8A7F72', fontFamily: 'var(--font-dm-sans)' }}
            >
              Javite nam se – odgovaramo brzo.
            </p>

            {formState === 'success' ? (
              <div className="py-10 flex flex-col gap-4">
                <span className="accent-line" />
                <h3
                  className="text-3xl font-light"
                  style={{ fontFamily: 'var(--font-cormorant)', color: '#1A1917' }}
                >
                  Upit primljen.
                </h3>
                <p style={{ color: '#8A7F72', fontFamily: 'var(--font-dm-sans)', fontSize: '0.9rem' }}>
                  Javit ćemo vam se u najkraćem roku.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">

                {/* Ime i prezime */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="imePrezime"
                    className="text-xs tracking-[0.1em] uppercase"
                    style={{ color: '#8A7F72', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    Ime i prezime *
                  </label>
                  <input
                    type="text"
                    id="imePrezime"
                    name="imePrezime"
                    value={form.imePrezime}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Vaše ime i prezime"
                    style={inputBase}
                    onFocus={onFocus}
                    onBlur={onBlur}
                  />
                </div>

                {/* Telefon */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="telefon"
                    className="text-xs tracking-[0.1em] uppercase"
                    style={{ color: '#8A7F72', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    id="telefon"
                    name="telefon"
                    value={form.telefon}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    placeholder="Vaš broj telefona"
                    style={inputBase}
                    onFocus={onFocus}
                    onBlur={onBlur}
                  />
                </div>

                {/* Vrsta usluge */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="usluga"
                    className="text-xs tracking-[0.1em] uppercase"
                    style={{ color: '#8A7F72', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    Vrsta usluge
                  </label>
                  <select
                    id="usluga"
                    name="usluga"
                    value={form.usluga}
                    onChange={handleChange}
                    style={{
                      ...inputBase,
                      color: form.usluga ? '#1A1917' : '#A09888',
                      cursor: 'pointer',
                      appearance: 'none' as const,
                    }}
                    onFocus={onFocus}
                    onBlur={onBlur}
                  >
                    {usluge.map((u) => (
                      <option key={u.value} value={u.value} disabled={u.value === ''}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Napomena */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="napomena"
                    className="text-xs tracking-[0.1em] uppercase"
                    style={{ color: '#8A7F72', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    Napomena
                  </label>
                  <textarea
                    id="napomena"
                    name="napomena"
                    value={form.napomena}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Kratki opis vašeg upita (opcionalno)"
                    style={{ ...inputBase, resize: 'none' }}
                    onFocus={onFocus}
                    onBlur={onBlur}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="self-start flex items-center gap-3 px-7 py-3.5 text-sm tracking-[0.12em] uppercase transition-all duration-300"
                  style={{
                    background: 'var(--accent)',
                    color: '#111110',
                    fontFamily: 'var(--font-dm-sans)',
                    fontWeight: 500,
                    opacity: formState === 'loading' ? 0.7 : 1,
                    cursor: formState === 'loading' ? 'not-allowed' : 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    if (formState !== 'loading')
                      e.currentTarget.style.background = 'var(--accent-light)'
                  }}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--accent)')}
                >
                  <Send size={14} />
                  {formState === 'loading' ? 'Šaljem...' : 'Pošaljite upit'}
                </button>

                {formState === 'error' && (
                  <p
                    className="text-sm"
                    style={{ color: '#C0504A', fontFamily: 'var(--font-dm-sans)' }}
                  >
                    Greška pri slanju. Pokušajte ponovo ili nas pozovite direktno.
                  </p>
                )}
              </form>
            )}
          </motion.div>

          {/* ── Desno: info ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="flex flex-col justify-center gap-7 lg:gap-9"
          >
            <div className="hidden lg:block w-12 h-px" style={{ background: 'var(--accent)' }} />

            <p
              className="text-2xl lg:text-3xl font-light leading-snug"
              style={{ fontFamily: 'var(--font-cormorant)', color: '#1A1917' }}
            >
              Dostupni smo za mjerenje i montažu.
            </p>

            {/* Telefon — klikabilan, ispravan format */}
            <a
              href="tel:+38761038789"
              className="flex items-center gap-4 group w-fit transition-colors duration-200"
              style={{ color: '#3A3530', fontFamily: 'var(--font-dm-sans)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#3A3530')}
            >
              <div
                className="w-11 h-11 flex items-center justify-center shrink-0 transition-colors duration-250"
                style={{ border: '1px solid rgba(26,25,23,0.15)' }}
              >
                <Phone size={16} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <p
                  className="text-xs tracking-[0.1em] uppercase mb-0.5"
                  style={{ color: '#A09888', fontFamily: 'var(--font-dm-sans)', fontSize: '0.65rem' }}
                >
                  Telefon
                </p>
                <p className="text-base font-medium">061 038 789</p>
              </div>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/asalplast"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group w-fit transition-colors duration-200"
              style={{ color: '#3A3530', fontFamily: 'var(--font-dm-sans)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#3A3530')}
            >
              <div
                className="w-11 h-11 flex items-center justify-center shrink-0 transition-colors duration-250"
                style={{ border: '1px solid rgba(26,25,23,0.15)' }}
              >
                <ExternalLink size={16} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <p
                  className="text-xs tracking-[0.1em] uppercase mb-0.5"
                  style={{ color: '#A09888', fontFamily: 'var(--font-dm-sans)', fontSize: '0.65rem' }}
                >
                  Facebook
                </p>
                <p className="text-sm">ASAL PLAST</p>
              </div>
            </a>

            {/* Info blok */}
            <div
              className="p-5 sm:p-6"
              style={{ background: '#F5F2EC', borderLeft: '2px solid var(--accent)' }}
            >
              <p
                className="text-sm leading-7"
                style={{ color: '#5A534A', fontFamily: 'var(--font-dm-sans)' }}
              >
                Radimo sa individualnim i poslovnim klijentima.
                Svaki projekat počinje procjenom na terenu.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
