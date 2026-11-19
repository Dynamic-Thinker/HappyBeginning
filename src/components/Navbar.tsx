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
  { label: 'Menu', href: '#menu-desserts' },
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
      setIsScrolled(val > 40)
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
            ? 'bg-white shadow-md border-b border-blue-100 py-3.5 dark:bg-[#0a0f1e] dark:border-blue-900/40'
            : 'bg-white/80 backdrop-blur-md border-b border-blue-50 py-4.5 dark:bg-[#0a0f1e]/80'
        )}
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
                  className="text-sm font-black tracking-wide transition-colors duration-200 cursor-pointer text-[#015de4] hover:text-[#013ec4] dark:text-blue-300 dark:hover:text-white"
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
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="flex items-center gap-2.5 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#015de4] flex items-center justify-center text-white text-xs font-black shadow-md group-hover:scale-105 transition-transform">
                  HB
                </div>
                <span
                  className="text-xl sm:text-2xl font-black tracking-tight text-[#015de4] dark:text-[#3b82f6]"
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
                    className="text-sm font-black tracking-wide transition-colors duration-200 cursor-pointer text-[#015de4] hover:text-[#013ec4] dark:text-blue-300 dark:hover:text-white"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Theme Switcher */}
              <ThemeToggle />

              {/* ORDER NOW CTA Button */}
              <button
                onClick={() => handleNav('#menu-desserts')}
                className="hidden sm:inline-flex items-center justify-center bg-[#015de4] hover:bg-[#013ec4] text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
              >
                ORDER NOW
              </button>

              {/* Mobile hamburger trigger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-[#015de4] dark:text-white cursor-pointer"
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
            className="fixed inset-x-0 top-16 z-40 bg-white dark:bg-[#0a0f1e] border-b border-blue-100 dark:border-blue-900 shadow-2xl p-6 md:hidden flex flex-col gap-4"
          >
            {[...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT].map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left text-base font-bold text-[#015de4] dark:text-gray-100 hover:text-[#013ec4] py-2 border-b border-blue-50 dark:border-gray-800"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#menu-desserts')}
              className="w-full bg-[#015de4] text-white font-bold text-center py-3 rounded-full mt-2"
            >
              ORDER NOW
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
