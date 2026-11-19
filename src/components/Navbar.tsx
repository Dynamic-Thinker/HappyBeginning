import { MotionValue } from 'framer-motion'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import clsx from 'clsx'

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

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (val) => {
      // Switch when scrolled past the top hero trigger
      setIsScrolled(val > 80)
    })
    return unsubscribe
  }, [scrollY])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 dark:bg-[#0a0f1e]/95 backdrop-blur-md shadow-md border-b border-blue-100/60 dark:border-blue-900/30 py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* True 3-Column Grid for exact center alignment */}
          <div className="grid grid-cols-2 md:grid-cols-3 items-center">
            
            {/* Left Column: Navigation links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS_LEFT.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={clsx(
                    'text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer',
                    isScrolled
                      ? 'text-[#1e293b] dark:text-gray-200 hover:text-[#015de4] dark:hover:text-[#3b82f6]'
                      : 'text-white/90 hover:text-white drop-shadow-sm'
                  )}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Center Column: Brand Title (Always geometrically centered) */}
            <div className="flex justify-start md:justify-center">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="flex items-center gap-2 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#015de4] flex items-center justify-center text-white text-xs font-black shadow-md group-hover:scale-105 transition-transform">
                  HB
                </div>
                <span
                  className={clsx(
                    'text-xl sm:text-2xl font-extrabold tracking-tight transition-colors duration-200',
                    isScrolled
                      ? 'text-[#015de4] dark:text-[#3b82f6]'
                      : 'text-white drop-shadow-md'
                  )}
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Happy Beginning
                </span>
              </a>
            </div>

            {/* Right Column: Links, Theme Toggle & CTA */}
            <div className="flex items-center justify-end gap-5">
              <div className="hidden md:flex items-center gap-7">
                {NAV_LINKS_RIGHT.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className={clsx(
                      'text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer',
                      isScrolled
                        ? 'text-[#1e293b] dark:text-gray-200 hover:text-[#015de4] dark:hover:text-[#3b82f6]'
                        : 'text-white/90 hover:text-white drop-shadow-sm'
                    )}
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Theme Switcher */}
              <ThemeToggle />

              {/* Order Now CTA */}
              <button
                onClick={() => handleNav('#menu')}
                className="hidden sm:inline-flex items-center justify-center bg-[#015de4] hover:bg-[#013ec4] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 cursor-pointer"
              >
                Order Now
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={clsx(
                  'md:hidden p-2 rounded-lg transition-colors cursor-pointer',
                  isScrolled ? 'text-[#1e293b] dark:text-white' : 'text-white'
                )}
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-white/98 dark:bg-[#0a0f1e]/98 backdrop-blur-xl border-b border-blue-100 dark:border-blue-900 shadow-2xl p-6 md:hidden flex flex-col gap-4"
          >
            {[...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT].map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left text-base font-bold text-[#1e293b] dark:text-gray-100 hover:text-[#015de4] py-2 border-b border-gray-100 dark:border-gray-800"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#menu')}
              className="w-full bg-[#015de4] text-white font-bold text-center py-3 rounded-full mt-2"
            >
              Explore Full Menu
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
