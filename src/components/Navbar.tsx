import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, ChevronDown, ChevronRight } from 'lucide-react'

const MENU_CATEGORIES = [
  { label: 'Layered Bowl Cakes (11 flavours)', href: '/menu/bowl-cakes/' },
  { label: 'Choco Laban Bowls (Kunafa)', href: '/menu/choco-laban/' },
  { label: 'Chocolate Loaded Waffles', href: '/menu/waffles/' },
  { label: 'Truffle Delight Cups', href: '/menu/truffle-delight-brownie-cups/' },
  { label: 'Stick Waffles & Mini Pancakes', href: '/menu/stick-waffles-mini-pancakes/' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false)
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState(false)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-expand mobile sub-menu if currently on a /menu route
  useEffect(() => {
    if (location.pathname.startsWith('/menu')) {
      setMobileSubMenuOpen(true)
    }
  }, [location.pathname])

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false)
    setMenuDropdownOpen(false)
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
    }
  }, [location.pathname])

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current)
      }
    }
  }, [])

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setMenuDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
    }
    closeTimeoutRef.current = setTimeout(() => {
      setMenuDropdownOpen(false)
    }, 280) // Grace period allowing seamless cursor traversal
  }

  // Mobile list item staggered entrance variants
  const mobileContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.04,
        staggerDirection: -1,
      },
    },
  }

  const mobileItemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 340,
        damping: 26,
      },
    },
    exit: {
      opacity: 0,
      x: 40,
      transition: { duration: 0.15 },
    },
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
          isScrolled
            ? 'py-2 bg-[#FFFDF9]/95 dark:bg-[#070d1e]/95 backdrop-blur-md shadow-md border-b border-blue-100/60 dark:border-neutral-800'
            : 'py-3 sm:py-3.5 bg-[#FFFDF9]/90 dark:bg-[#070d1e]/90 backdrop-blur-sm border-b border-blue-100/30'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo, Brand Name & Tagline */}
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#015de4] rounded-xl shrink-0"
                aria-label="Happy Beginning Home"
              >
                <img
                  src="/assets/logo/logo.svg"
                  alt="Happy Beginning Logo"
                  className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/logo.svg'
                  }}
                />
              </Link>
              <div className="flex flex-col justify-center">
                <Link
                  to="/"
                  className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#015de4] rounded"
                  aria-label="Happy Beginning"
                >
                  <img
                    src="/assets/logo/brand_name.svg"
                    alt="Happy Beginning"
                    className="h-7.5 sm:h-8.5 md:h-9 w-auto object-contain transition-transform group-hover:scale-102 dark:brightness-[2.2] dark:saturate-[1.25] dark:drop-shadow-[0_0_10px_rgba(59,130,246,0.35)]"
                  />
                </Link>
                <a
                  href="https://www.arhtraininginstitute.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] sm:text-[10px] md:text-[10.5px] font-bold tracking-wider text-slate-500 dark:text-blue-300 hover:text-[#015de4] dark:hover:text-blue-200 transition-colors uppercase leading-none mt-0.5 sm:mt-1 hover:underline"
                >
                  UNIT OF ARH SOLUTIONS PVT LTD
                </a>
              </div>
            </div>

            {/* Desktop Navigation Links & Action Button (Grouped on Right) */}
            <div className="hidden lg:flex items-center gap-7">
              <nav className="flex items-center gap-6">
                <Link
                  to="/"
                  className={`text-sm font-semibold transition-colors ${
                    location.pathname === '/'
                      ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                      : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                  }`}
                >
                  Home
                </Link>

                {/* Menu Link with Dropdown & Hover Delay Bridge */}
                <div
                  className="relative py-2"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    to="/menu/"
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                      location.pathname.startsWith('/menu')
                        ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                        : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                    }`}
                  >
                    <span>Menu</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        menuDropdownOpen ? 'rotate-180' : 'opacity-70'
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {menuDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                        className="absolute top-full left-0 pt-2 w-64 z-50 before:absolute before:inset-x-0 before:-top-3 before:h-4 before:content-['']"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="p-2.5 rounded-2xl bg-white dark:bg-[#0c1630] border border-slate-200 dark:border-neutral-800 shadow-xl space-y-1">
                          <Link
                            to="/menu/"
                            className="block px-3 py-2 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4] transition-colors"
                          >
                            All Categories Index
                          </Link>
                          <div className="h-px bg-slate-100 dark:bg-neutral-800 my-1" />
                          {MENU_CATEGORIES.map((cat) => (
                            <Link
                              key={cat.href}
                              to={cat.href}
                              className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4] transition-colors"
                            >
                              {cat.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  to="/locations/mogappair-east/"
                  className={`text-sm font-semibold transition-colors ${
                    location.pathname.startsWith('/locations')
                      ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                      : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                  }`}
                >
                  Find Us
                </Link>
              </nav>

              <Link
                to="/order-online/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#015de4] hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-98 transition-all min-h-[44px]"
              >
                <ShoppingBag size={14} />
                <span>Order Online</span>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle (Theme Button Removed) */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-800 dark:text-slate-200 active:scale-95 transition-all focus:outline-none"
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation with Maximum z-index and Staggered Right-to-Left Animation */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[9999] lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Drawer Container */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="absolute top-18 sm:top-20 inset-x-0 bottom-0 bg-[#FFFDF9]/98 dark:bg-[#070d1e]/98 backdrop-blur-2xl border-t border-slate-200 dark:border-neutral-800 shadow-2xl overflow-y-auto px-6 pt-5 pb-10 flex flex-col justify-between"
            >
              <motion.div
                variants={mobileContainerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-3"
              >
                {/* 1. Home Item */}
                <motion.div variants={mobileItemVariants}>
                  <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className={`min-h-[48px] flex items-center px-4 py-3 rounded-2xl text-base font-bold transition-all ${
                      location.pathname === '/'
                        ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4]'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60'
                    }`}
                  >
                    Home
                  </Link>
                </motion.div>

                {/* 2. Menu Item with Expandable Sub-Dropdown Accordion */}
                <motion.div variants={mobileItemVariants} className="rounded-2xl overflow-hidden">
                  <div
                    className={`min-h-[48px] flex items-center justify-between px-4 py-3 rounded-2xl transition-all cursor-pointer ${
                      location.pathname.startsWith('/menu')
                        ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4] font-bold'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60 font-semibold'
                    }`}
                    onClick={() => setMobileSubMenuOpen((prev) => !prev)}
                  >
                    <Link
                      to="/menu/"
                      onClick={(e) => {
                        e.stopPropagation()
                        setMobileOpen(false)
                      }}
                      className="text-base flex-1"
                    >
                      Menu
                    </Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setMobileSubMenuOpen((prev) => !prev)
                      }}
                      className="p-1 text-slate-500 hover:text-[#015de4] transition-transform"
                      aria-label="Toggle Menu Categories"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          mobileSubMenuOpen ? 'rotate-180 text-[#015de4]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Sub-Dropdown Categories List */}
                  <AnimatePresence initial={false}>
                    {mobileSubMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                        className="pl-4 pr-1 py-1.5 space-y-1 my-1 border-l-2 border-blue-200 dark:border-neutral-700 ml-4 overflow-hidden"
                      >
                        <Link
                          to="/menu/"
                          onClick={() => setMobileOpen(false)}
                          className="min-h-[40px] flex items-center px-3 py-2 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-[#015de4] hover:bg-blue-50/60 dark:hover:bg-neutral-800/60"
                        >
                          All Categories Index
                        </Link>
                        {MENU_CATEGORIES.map((cat) => (
                          <Link
                            key={cat.href}
                            to={cat.href}
                            onClick={() => setMobileOpen(false)}
                            className="min-h-[40px] flex items-center px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-[#015de4] hover:bg-blue-50/60 dark:hover:bg-neutral-800/60"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* 3. Find Us Item */}
                <motion.div variants={mobileItemVariants}>
                  <Link
                    to="/locations/mogappair-east/"
                    onClick={() => setMobileOpen(false)}
                    className={`min-h-[48px] flex items-center px-4 py-3 rounded-2xl text-base font-bold transition-all ${
                      location.pathname.startsWith('/locations')
                        ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4]'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60'
                    }`}
                  >
                    Find Us
                  </Link>
                </motion.div>

                {/* 4. Order Online Item */}
                <motion.div variants={mobileItemVariants} className="pt-2">
                  <Link
                    to="/order-online/"
                    onClick={() => setMobileOpen(false)}
                    className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
                  >
                    <ShoppingBag size={17} />
                    <span>Order Online</span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Bottom tag in mobile menu */}
              <div className="pt-6 text-center">
                <a
                  href="https://www.arhtraininginstitute.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500 hover:underline uppercase"
                >
                  UNIT OF ARH SOLUTIONS PVT LTD
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
