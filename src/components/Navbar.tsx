import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, ChevronDown } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'
import { handleOrderOnline } from '../utils/orderRedirect'

const MENU_CATEGORIES = [
  { label: 'Layered Bowl Cakes', href: '/menu/bowl-cakes/' },
  { label: 'Choco Laban Bowls', href: '/menu/choco-laban/' },
  { label: 'Chocolate Loaded Waffles', href: '/menu/waffles/' },
  { label: 'Truffle Delight Cups', href: '/menu/truffle-delight-brownie-cups/' },
  { label: 'Stick Waffles', href: '/menu/stick-waffles-mini-pancakes/#stick-waffles' },
  { label: 'Mini Pancakes', href: '/menu/stick-waffles-mini-pancakes/#mini-pancakes' },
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
    } else {
      setMobileSubMenuOpen(false)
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

  // Mobile list item staggered entrance variants (Apple fluid motion)
  const mobileContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.06,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.03,
        staggerDirection: -1,
      },
    },
  }

  const mobileItemVariants = {
    hidden: { opacity: 0, x: 25 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 360,
        damping: 28,
      },
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: { duration: 0.15 },
    },
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
          isScrolled
            ? 'py-2 bg-[#FFFDF9]/95 dark:bg-[#070d1e]/95 backdrop-blur-md shadow-md border-b border-blue-100/60 dark:border-neutral-800'
            : 'py-2 sm:py-3.5 bg-[#FFFDF9]/90 dark:bg-[#070d1e]/90 backdrop-blur-sm border-b border-blue-100/30'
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
                  className="w-12 h-12 sm:w-15 sm:h-15 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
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
                            All Categories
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
                  to="/about/"
                  className={`text-sm font-semibold transition-colors ${
                    location.pathname.startsWith('/locations')
                      ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                      : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                  }`}
                >
                  About Us
                </Link>
              </nav>

              <a
                href={SHOP_INFO.swiggyUrl}
                onClick={handleOrderOnline}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#015de4] hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-98 transition-all min-h-[44px]"
              >
                <span>Order Online</span>
                <ShoppingBag size={14} />
              </a>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileOpen((prev) => {
                    if (!location.pathname.startsWith('/menu') && !prev) {
                      setMobileSubMenuOpen(false)
                    }
                    return !prev
                  })
                }
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-800 dark:text-slate-200 active:scale-95 transition-all focus:outline-none"
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Side Sheet Navigation with Apple-Style Half-Screen Layout & Frosted Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[9999] lg:hidden">
            {/* Apple Frosted Backdrop covering the full screen (the left half remains visible and blurred) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Side Drawer Panel (covering approximately half the screen on the right) */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: 'spring',
                damping: 30,
                stiffness: 320,
                mass: 0.8,
              }}
              className="absolute top-0 right-0 bottom-0 w-[58%] sm:w-1/2 min-w-[210px] max-w-[280px] bg-[#FFFDF9]/96 dark:bg-[#070d1e]/96 backdrop-blur-2xl border-l border-slate-200/60 dark:border-neutral-800 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              {/* Top Drawer Header with close button */}
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-200/60 dark:border-neutral-800/80 shrink-0">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/logo/logo.svg"
                    alt="Logo"
                    className="w-6 h-6 object-contain"
                  />
                  <span className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                    <img
                    src="/assets/logo/brand_name.svg"
                    alt="Happy Beginning"
                    className="h-7.5 sm:h-8.5 md:h-9 w-auto object-contain transition-transform group-hover:scale-102 dark:brightness-[2.2] dark:saturate-[1.25] dark:drop-shadow-[0_0_10px_rgba(59,130,246,0.35)]"
                    />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-700 dark:text-slate-300 active:scale-90 transition-all focus:outline-none"
                  aria-label="Close navigation"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 px-3.5 pt-3 pb-6 overflow-y-auto">
                <motion.div
                  variants={mobileContainerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-2"
                >
                  {/* 1. Home Item */}
                  <motion.div variants={mobileItemVariants}>
                    <Link
                      to="/"
                      onClick={() => setMobileOpen(false)}
                      className={`min-h-[40px] flex items-center px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                        location.pathname === '/'
                          ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4] font-bold'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60'
                      }`}
                    >
                      Home
                    </Link>
                  </motion.div>

                  {/* 2. Menu Item with Expandable Sub-Dropdown Accordion */}
                  <motion.div variants={mobileItemVariants} className="rounded-xl overflow-hidden">
                    <div
                      className={`min-h-[40px] flex items-center justify-between px-3 py-2 rounded-xl transition-all cursor-pointer ${
                        location.pathname.startsWith('/menu')
                          ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4] font-bold'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60 font-semibold text-sm'
                      }`}
                      onClick={() => setMobileSubMenuOpen((prev) => !prev)}
                    >
                      <Link
                        to="/menu/"
                        onClick={(e) => {
                          e.stopPropagation()
                          setMobileOpen(false)
                        }}
                        className="text-sm flex-1"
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
                          size={16}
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
                          className="pl-2.5 pr-1 py-1 space-y-0.5 my-1 border-l-2 border-blue-200/70 dark:border-neutral-700 ml-3 overflow-hidden"
                        >
                          <Link
                            to="/menu/"
                            onClick={() => setMobileOpen(false)}
                            className="min-h-[32px] flex items-center px-2.5 py-1 rounded-lg text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-[#015de4] hover:bg-blue-50/60 dark:hover:bg-neutral-800/60 transition-colors"
                          >
                            All Categories
                          </Link>
                          {MENU_CATEGORIES.map((cat) => (
                            <Link
                              key={cat.href}
                              to={cat.href}
                              onClick={() => setMobileOpen(false)}
                              className={`min-h-[30px] flex items-center px-2.5 py-1 rounded-lg text-xs font-medium transition-colors truncate ${
                                location.pathname.includes(cat.href)
                                  ? "bg-blue-50 dark:bg-neutral-800 text-[#015de4]"
                                  : "text-slate-700 dark:text-slate-300 hover:text-[#015de4] hover:bg-blue-50/60 dark:hover:bg-neutral-800/60"
                              }`}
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
                      to="/about/"
                      onClick={() => setMobileOpen(false)}
                      className={`min-h-[40px] flex items-center px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                        location.pathname.startsWith('/about')
                          ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4]'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60'
                      }`}
                    >
                      About Us
                    </Link>
                  </motion.div>

                  {/* 4. Contact Us Item */}
                  <motion.div variants={mobileItemVariants}>
                    <Link
                      to="/locations/mogappair-east/"
                      onClick={() => setMobileOpen(false)}
                      className={`min-h-[40px] flex items-center px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                        location.pathname.startsWith('/locations/mogappair-east/')
                          ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4]'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60'
                      }`}
                    >
                      Contact Us
                    </Link>
                  </motion.div>

                  {/* 5. Order Online Item */}
                  <motion.div variants={mobileItemVariants} className="pt-2">
                    <a
                      href={SHOP_INFO.swiggyUrl}
                      onClick={(e) => {
                        setMobileOpen(false)
                        handleOrderOnline(e)
                      }}
                      className="w-full min-h-[40px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all"
                    >
                      <span>Order Online</span>
                      <ShoppingBag size={14} />
                    </a>
                  </motion.div>
                </motion.div>
              </div>

              {/* Subtle Bottom Accent */}
              <div className="px-4 py-12 border-t border-slate-200/40 dark:border-neutral-800/50 text-[10px] text-slate-400 dark:text-slate-600 text-center font-medium">
                <a
                  href="https://www.arhtraininginstitute.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] sm:text-[10px] md:text-[10.5px] font-bold tracking-wider text-slate-500 dark:text-blue-300 hover:text-[#015de4] dark:hover:text-blue-200 transition-colors uppercase leading-none mt-0.5 sm:mt-1 hover:underline"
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
