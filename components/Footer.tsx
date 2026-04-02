'use client'

import { ExternalLink, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'Radovi', href: '#radovi' },
  { label: 'Usluge', href: '#usluge' },
  { label: 'Recenzije', href: '#recenzije' },
  { label: 'Kontakt', href: '#kontakt' },
]

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-dark)',
        borderTop: '2px solid var(--accent)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-8 lg:pt-16 lg:pb-10">

        {/* 3-col grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-14 pb-10"
          style={{ borderBottom: '1px solid rgba(192,164,107,0.1)' }}
        >

          {/* Kolona 1: brend + opis + social */}
          <div className="flex flex-col gap-5">
            <div>
              <img
                src="/logo/asal-logo.png"
                alt="ASAL PLAST"
                width={260}
                height={88}
                className="h-20 w-auto object-contain"
                style={{ display: 'block' }}
              />
            </div>

            <p
              className="text-sm leading-7"
              style={{ color: 'rgba(245,242,236,0.42)', fontFamily: 'var(--font-dm-sans)' }}
            >
              Specijalizirani smo za izradu i ugradnju aluminijskih ograda,
              PVC stolarije, roletni i komarnika.
            </p>

            <a
              href="https://www.facebook.com/asalplast"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 w-fit transition-colors duration-200"
              style={{ color: 'rgba(245,242,236,0.38)', fontFamily: 'var(--font-dm-sans)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,242,236,0.38)')}
            >
              <ExternalLink size={14} />
              <span className="text-xs tracking-wide">Facebook</span>
            </a>
          </div>

          {/* Kolona 2: navigacija */}
          <div className="flex flex-col gap-3">
            <p
              className="text-xs tracking-[0.15em] uppercase mb-1"
              style={{ color: 'var(--accent)', fontFamily: 'var(--font-dm-sans)' }}
            >
              Navigacija
            </p>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm transition-colors duration-200 w-fit"
                style={{ color: 'rgba(245,242,236,0.42)', fontFamily: 'var(--font-dm-sans)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,242,236,0.42)')}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Kolona 3: kontakt */}
          <div className="flex flex-col gap-4">
            <p
              className="text-xs tracking-[0.15em] uppercase mb-1"
              style={{ color: 'var(--accent)', fontFamily: 'var(--font-dm-sans)' }}
            >
              Kontakt
            </p>

            <a
              href="tel:+38761038789"
              className="flex items-center gap-3 transition-colors duration-200 w-fit"
              style={{ color: 'rgba(245,242,236,0.55)', fontFamily: 'var(--font-dm-sans)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,242,236,0.55)')}
            >
              <Phone size={13} style={{ color: 'var(--accent)' }} />
              <span className="text-sm">061 038 789</span>
            </a>

            <a
              href="#kontakt"
              className="mt-3 inline-flex items-center justify-center px-5 py-3 text-xs tracking-[0.12em] uppercase transition-all duration-300 w-fit"
              style={{
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
                fontFamily: 'var(--font-dm-sans)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--accent)'
                e.currentTarget.style.color = '#111110'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--accent)'
              }}
            >
              Zatražite ponudu
            </a>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-6">
          <p
            className="text-xs"
            style={{ color: 'rgba(245,242,236,0.2)', fontFamily: 'var(--font-dm-sans)' }}
          >
            © 2025 ASAL PLAST. Sva prava zadržana.
          </p>
          <p
            className="text-xs"
            style={{ color: 'rgba(245,242,236,0.12)', fontFamily: 'var(--font-dm-sans)' }}
          >
            Bosna i Hercegovina
          </p>
        </div>

      </div>
    </footer>
  )
}
