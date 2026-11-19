import { MotionValue } from 'framer-motion'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import clsx from 'clsx'
import { getLenis } from '../hooks/useLenis'
import { useTheme } from '../hooks/useTheme'

interface NavbarProps {
  scrollY: MotionValue<number>
}

const NAV_LINKS_LEFT = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#about' },
]

const NAV_LINKS_RIGHT = [
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ scrollY }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [heroProgress, setHeroProgress] = useState(0)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const { theme } = useTheme()

  useEffect(() => {
    const handleHeroProgress = (e: Event) => {
      const customEvent = e as CustomEvent<{ progress: number; activeIndex: number }>
      if (customEvent.detail) {
        if (typeof customEvent.detail.progress === 'number') {
          setHeroProgress(customEvent.detail.progress)
        }
        if (typeof customEvent.detail.activeIndex === 'number') {
          setCurrentSlideIndex(customEvent.detail.activeIndex)
        }
      }
    }
    const handleSlideNav = (e: Event) => {
      const customEvent = e as CustomEvent<{ index: number }>
      if (customEvent.detail && typeof customEvent.detail.index === 'number') {
        setCurrentSlideIndex(customEvent.detail.index)
        if (customEvent.detail.index > 0) {
          setHeroProgress(1)
        }
      }
    }

    window.addEventListener('app:hero-progress', handleHeroProgress)
    window.addEventListener('app:go-slide', handleSlideNav)
    return () => {
      window.removeEventListener('app:hero-progress', handleHeroProgress)
      window.removeEventListener('app:go-slide', handleSlideNav)
    }
  }, [])

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (val) => {
      setIsScrolled(val > 40)
    })
    return unsubscribe
  }, [scrollY])

  const handleNav = (href: string) => {
    setMobileOpen(false)

    if (href === '#menu' || href === '#menu-desserts') {
      window.dispatchEvent(new CustomEvent('app:go-slide', { detail: { index: 1 } }))
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(0, { duration: 0.8 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (href === '#featured') {
      const lenis = getLenis()
      if (lenis) lenis.scrollTo('#featured', { duration: 1.2 })
      else document.querySelector('#featured')?.scrollIntoView({ behavior: 'smooth' })
      return
    }

    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(href, { duration: 1.2 })
    } else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[101] transition-all duration-300 border-b border-blue-50 dark:border-neutral-800 py-3.5 bg-white dark:bg-black"
        style={{
          backgroundColor: theme === 'dark' ? '#000000' : '#ffffff',
          transform: currentSlideIndex === 0 ? `translate3d(0, ${(1 - Math.min(1, heroProgress * 1.6)) * -28}px, 0)` : 'translate3d(0, 0, 0)',
          opacity: currentSlideIndex === 0 ? 0.35 + Math.min(1, heroProgress * 1.6) * 0.65 : 1,
        }}
      >
        <div className="w-full px-6 sm:px-10 lg:px-14">
          {/* True 3-Part Layout: Left links at left end, Brand centered, Right links at right end */}
          <div className="flex items-center justify-between">
            
            {/* Left End: Menu, Our Story */}
            <div className="hidden md:flex items-center gap-8 w-1/3 justify-start">
              {NAV_LINKS_LEFT.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-sm font-black tracking-wide transition-colors duration-200 cursor-pointer text-[#015de4] hover:text-[#013ec4] dark:text-white dark:hover:text-blue-400"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Center: Happy Beginning Brand Title (Always geometrically centered) */}
            <div className="flex justify-center flex-1 md:w-1/3">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  window.dispatchEvent(new CustomEvent('app:go-slide', { detail: { index: 0 } }))
                  const lenis = getLenis()
                  if (lenis) {
                    lenis.scrollTo(0, { duration: 0.8 })
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
                className="flex items-center gap-2.5 group cursor-pointer"
              >
                <img
                  src="/logo.svg"
                  alt="Happy Beginning Logo"
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
                />
                <span
                  className="text-xl sm:text-2xl font-black tracking-tight text-[#015de4] dark:text-white transition-colors duration-200"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Happy Beginning
                </span>
              </a>
            </div>

            {/* Right End: Gallery, Contact, Theme Toggle & ORDER NOW */}
            <div className="flex items-center justify-end gap-6 w-1/3">
              <div className="hidden md:flex items-center gap-7">
                {NAV_LINKS_RIGHT.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className="text-sm font-black tracking-wide transition-colors duration-200 cursor-pointer text-[#015de4] hover:text-[#013ec4] dark:text-white dark:hover:text-blue-400"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Theme Switcher */}
              <ThemeToggle />

              {/* ORDER NOW CTA Button */}
              <button
                onClick={() => handleNav('#menu')}
                className="hidden sm:inline-flex items-center justify-center bg-[#015de4] hover:bg-[#013ec4] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
              >
                ORDER NOW
              </button>

              {/* Mobile hamburger trigger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-[#015de4] dark:text-white hover:bg-blue-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer with highest z-axis to prevent being hidden by slides */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-[100] bg-white dark:bg-black border-b border-blue-100 dark:border-neutral-800 shadow-2xl p-6 md:hidden flex flex-col gap-4"
            style={{ backgroundColor: theme === 'dark' ? '#000000' : '#ffffff' }}
          >
            {[...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT].map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left text-base font-bold text-[#015de4] dark:text-white hover:text-[#013ec4] dark:hover:text-blue-400 py-2 border-b border-blue-50 dark:border-neutral-800 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#menu-desserts')}
              className="w-full bg-[#015de4] dark:bg-blue-600 hover:bg-[#013ec4] dark:hover:bg-blue-500 text-white font-bold text-center py-3 rounded-full mt-2 transition-colors cursor-pointer"
            >
              ORDER NOW
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
