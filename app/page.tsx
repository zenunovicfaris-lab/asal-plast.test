import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import RadoviSection from '@/components/RadoviSection'
import UslugeSection from '@/components/UslugeSection'
import BrandoviSection from '@/components/BrandoviSection'
import RecenzijeSection from '@/components/RecenzijeSection'
import KontaktSection from '@/components/KontaktSection'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <BrandoviSection />
        <RadoviSection />
        <UslugeSection />
        <RecenzijeSection />
        <KontaktSection />
      </main>
      <Footer />
    </>
  )
}
