import { useTheme } from './hooks/useTheme'
import { useLenis } from './hooks/useLenis'
import { useSectionScroll } from './hooks/useSectionScroll'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import Marquee from './components/Marquee'
import CategorySection from './sections/CategorySection'
import FeaturedItems from './sections/FeaturedItems'
import AboutSection from './sections/AboutSection'
import GallerySection from './sections/GallerySection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'
import MascotWidget from './components/Mascot'
import ZoomStackSection from './components/ZoomStackSection'
import { DESSERT_ITEMS, SHAKE_ITEMS, SPECIAL_ITEMS } from './data/menuData'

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
        {/* Hero Section with 118-Frame Dessert Scroll Animation */}
        <div id="hero">
          <HeroSection scrollY={scrollY} />
        </div>

        {/* Marquee Separator in Feel Laban Royal Cobalt Blue */}
        <Marquee />

        {/* Slide 1: Handcrafted Desserts (Grid View, ZoomStack) */}
        <ZoomStackSection id="menu-desserts">
          <CategorySection
            id="menu-desserts"
            title="Handcrafted Desserts"
            subtitle="Classic French custards, warm molten chocolate creations, and golden honeyed baklava."
            items={DESSERT_ITEMS}
          />
        </ZoomStackSection>

        {/* Slide 2: Artisan Milkshakes (Grid View, ZoomStack) */}
        <ZoomStackSection id="menu-shakes">
          <CategorySection
            id="menu-shakes"
            title="Artisan Milkshakes"
            subtitle="Velvety thickshakes churned with farm-fresh whole cream, organic berries, and gourmet confections."
            items={SHAKE_ITEMS}
          />
        </ZoomStackSection>

        {/* Slide 3: Signature Specials (Grid View, ZoomStack) */}
        <ZoomStackSection id="menu-specials">
          <CategorySection
            id="menu-specials"
            title="Signature Specials"
            subtitle="Our chef’s most celebrated sweet creations, prepared to order with artisan passion."
            items={SPECIAL_ITEMS}
          />
        </ZoomStackSection>

        {/* Slide 4: Highlights Signature Collection */}
        <ZoomStackSection id="featured">
          <FeaturedItems />
        </ZoomStackSection>

        {/* Slide 5: Brand Heritage & Animated Counter */}
        <ZoomStackSection id="about">
          <AboutSection />
        </ZoomStackSection>

        {/* Slide 6: Visual Feast Gallery (Clean White Overlays, No Black) */}
        <ZoomStackSection id="gallery">
          <GallerySection />
        </ZoomStackSection>

        {/* Slide 7: Boutique Location & Contact */}
        <ZoomStackSection id="contact" isLast={true}>
          <ContactSection />
        </ZoomStackSection>
      </main>

      <Footer />
      <MascotWidget />
    </div>
  )
}
