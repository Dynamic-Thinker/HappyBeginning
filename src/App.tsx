import { useEffect } from 'react'
import { useTheme } from './hooks/useTheme'
import { useLenis, getLenis } from './hooks/useLenis'
import Navbar from './components/Navbar'
import Marquee from './components/Marquee'
import MenuStackSection from './sections/MenuStackSection'
import FeaturedItems from './sections/FeaturedItems'
import AboutSection from './sections/AboutSection'
import GallerySection from './sections/GallerySection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'
import MascotWidget from './components/Mascot'

export default function App() {
  const { theme } = useTheme()
  const scrollY = useLenis()

  // Transition from Highlights (#featured) up to Menu Stack (Slide 3: Specials)
  useEffect(() => {
    let isTransitioning = false
    let touchStartY = 0

    const handleWheel = (e: WheelEvent) => {
      if (isTransitioning) return
      const featuredEl = document.querySelector('#featured') as HTMLElement | null
      if (!featuredEl) return

      // If user is at or above the top of #featured and scrolls UP:
      if (e.deltaY < 0 && window.scrollY <= featuredEl.offsetTop + 40 && window.scrollY > 0) {
        isTransitioning = true
        // Set Slide 3 (Specials) active in the menu stack
        window.dispatchEvent(new CustomEvent('app:go-slide', { detail: { index: 3 } }))
        const lenis = getLenis()
        if (lenis) {
          lenis.scrollTo(0, { duration: 0.8 })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
        setTimeout(() => {
          isTransitioning = false
        }, 1000)
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (isTransitioning) return
      const featuredEl = document.querySelector('#featured') as HTMLElement | null
      if (!featuredEl) return

      const deltaY = touchStartY - e.touches[0].clientY
      // If user swipes down (scrolling up) while at the top of #featured:
      if (deltaY < -25 && window.scrollY <= featuredEl.offsetTop + 40 && window.scrollY > 0) {
        isTransitioning = true
        window.dispatchEvent(new CustomEvent('app:go-slide', { detail: { index: 3 } }))
        const lenis = getLenis()
        if (lenis) {
          lenis.scrollTo(0, { duration: 0.8 })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
        setTimeout(() => {
          isTransitioning = false
        }, 1000)
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  return (
    <div
      data-theme={theme}
      className="min-h-screen relative selection:bg-[#015de4] selection:text-white"
      style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}
    >
      <Navbar scrollY={scrollY} />

      <main className="relative">
        {/* Unified 4-Slide Stack: Home (118-Frame Canvas) -> Desserts -> Milkshakes -> Specials */}
        <MenuStackSection />

        {/* Highlights Section: Normal Document-Flow Section with Feel Laban Cobalt Gradients */}
        <FeaturedItems />

        {/* Marquee Separator Ribbon */}
        <div id="marquee-after-menu">
          <Marquee />
        </div>

        {/* Brand Heritage & Animated Counter */}
        <AboutSection />

        {/* Visual Feast Gallery */}
        <GallerySection />

        {/* Boutique Location & Contact */}
        <ContactSection />
      </main>

      <Footer />
      <MascotWidget />
    </div>
  )
}
