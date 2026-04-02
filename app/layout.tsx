import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ASAL PLAST – Aluminijske ograde, PVC stolarija i roletne u BiH',
  description:
    'Profesionalna ugradnja aluminijskih ograda, PVC stolarije, roletni i komarnika. Radimo s brendovima REHAU, Salamander, Schuco i VEKA. Zatražite ponudu.',
  keywords: [
    'PVC stolarija Bosna',
    'aluminijske ograde BiH',
    'roletne Bosna i Hercegovina',
    'PVC prozori i vrata',
    'REHAU stolarija',
    'Salamander PVC',
    'komarnici BiH',
    'ASAL PLAST',
  ],
  openGraph: {
    title: 'ASAL PLAST – Aluminijske ograde i PVC stolarija',
    description:
      'Premium ugradnja aluminijskih ograda, PVC stolarije, roletni i komarnika. REHAU, Salamander, Schuco, VEKA.',
    locale: 'bs_BA',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'ASAL PLAST',
  description:
    'Proizvodnja i ugradnja aluminijskih ograda, PVC stolarije, roletni i komarnika u Bosni i Hercegovini.',
  '@id': 'https://asalplast.ba',
  url: 'https://asalplast.ba',
  areaServed: {
    '@type': 'Country',
    name: 'Bosnia and Herzegovina',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Usluge',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Aluminijske ograde' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'PVC stolarija' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Roletne' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Komarnici' } },
    ],
  },
  brand: [
    { '@type': 'Brand', name: 'REHAU' },
    { '@type': 'Brand', name: 'Salamander' },
    { '@type': 'Brand', name: 'Schuco' },
    { '@type': 'Brand', name: 'VEKA' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bs"
      className={`${cormorant.variable} ${dmSans.variable}`}
      style={{ overflowX: 'hidden' }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ overflowX: 'hidden' }}>{children}</body>
    </html>
  )
}
