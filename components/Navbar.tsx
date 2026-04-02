'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'Radovi', href: '#radovi' },
  { label: 'Usluge', href: '#usluge' },
  { label: 'Recenzije', href: '#recenzije' },
  { label: 'Kontakt', href: '#kontakt' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(17, 17, 16, 0.97)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(192, 164, 107, 0.12)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#pocetna"
            onClick={(e) => { e.preventDefault(); handleNavClick('#pocetna') }}
            className="flex items-center"
            aria-label="ASAL PLAST – naslovna stranica"
          >
            <img
              src="/logo/asal-logo.png"
              alt="ASAL PLAST"
              width={240}
              height={80}
              className="h-[4.5rem] w-auto object-contain"
              style={{ display: 'block' }}
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                className="text-xs tracking-[0.12em] uppercase transition-colors duration-200"
                style={{
                  color: 'rgba(245, 242, 236, 0.65)',
                  fontFamily: 'var(--font-dm-sans)',
                  fontWeight: 400,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245, 242, 236, 0.65)')}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex">
            <a
              href="#kontakt"
              onClick={(e) => { e.preventDefault(); handleNavClick('#kontakt') }}
              className="text-xs tracking-[0.14em] uppercase px-6 py-2.5 border transition-all duration-300"
              style={{
                borderColor: 'var(--accent)',
                color: 'var(--accent)',
                fontFamily: 'var(--font-dm-sans)',
                fontWeight: 500,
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

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Zatvori meni' : 'Otvori meni'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col lg:hidden transition-all duration-400"
        style={{
          background: 'rgba(17, 17, 16, 0.98)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-8px)',
        }}
      >
        <div className="flex flex-col items-center justify-center flex-1 gap-8 pt-16">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
              className="text-lg tracking-[0.18em] uppercase"
              style={{
                color: 'rgba(245, 242, 236, 0.75)',
                fontFamily: 'var(--font-dm-sans)',
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={(e) => { e.preventDefault(); handleNavClick('#kontakt') }}
            className="mt-4 text-sm tracking-[0.14em] uppercase px-8 py-3 border"
            style={{
              borderColor: 'var(--accent)',
              color: 'var(--accent)',
              fontFamily: 'var(--font-dm-sans)',
            }}
          >
            Zatražite ponudu
          </a>
        </div>
      </div>
    </>
  )
}
