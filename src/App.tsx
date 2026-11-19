import { useTheme } from './hooks/useTheme'
import { useLenis } from './hooks/useLenis'
import { useSectionScroll } from './hooks/useSectionScroll'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import Marquee from './components/Marquee'
import MenuShowcase from './sections/MenuShowcase'
import FeaturedItems from './sections/FeaturedItems'
import AboutSection from './sections/AboutSection'
import GallerySection from './sections/GallerySection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'
import MascotWidget from './components/Mascot'
import ZoomStackSection from './components/ZoomStackSection'

export default function App() {
  const { theme } = useTheme()
  const scrollY = useLenis()
  useSectionScroll()

  return (
    <div
      data-theme={theme}
      className="min-h-screen relative selection:bg-[#015de4] selection:text-white"
      style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}
    >
      <Navbar scrollY={scrollY} />

      <main className="relative">
        {/* Hero Section with Frame-by-Frame Scroll Scrubbing */}
        <div id="hero">
          <HeroSection scrollY={scrollY} />
        </div>

        {/* Marquee Separator */}
        <Marquee />

        {/* ZoomStack Sections with smooth stacked scaling */}
        <ZoomStackSection id="menu">
          <MenuShowcase />
        </ZoomStackSection>

        <ZoomStackSection id="featured">
          <FeaturedItems />
        </ZoomStackSection>

        <ZoomStackSection id="about">
          <AboutSection />
        </ZoomStackSection>

        <ZoomStackSection id="gallery">
          <GallerySection />
        </ZoomStackSection>

        <ZoomStackSection id="contact" isLast={true}>
          <ContactSection />
        </ZoomStackSection>
      </main>

      <Footer />
      <MascotWidget />
    </div>
  )
}
