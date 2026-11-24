import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, ChevronDown } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu/' },
  { label: 'Our Story', href: '/about/' },
  { label: 'Find Us', href: '/locations/mogappair-east/' },
  { label: 'FAQs', href: '/faq/' },
  { label: 'Party Orders', href: '/party-orders/' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false)
    setMenuDropdownOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-2.5 bg-[#FFFDF9]/92 dark:bg-[#070d1e]/92 backdrop-blur-md shadow-md border-b border-blue-100/60 dark:border-neutral-800'
            : 'py-4 bg-[#FFFDF9]/85 dark:bg-[#070d1e]/85 backdrop-blur-sm border-b border-blue-100/30'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo & Brand Name */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#015de4] rounded-xl"
            >
              <img
                src="/assets/logo/logo.svg"
                alt="Happy Beginning Logo"
                className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/logo.svg'
                }}
              />
              <div className="flex items-center">
                <img
                  src="/assets/logo/brand_name.svg"
                  alt="Happy Beginning"
                  className="h-7 sm:h-8.5 w-auto object-contain transition-transform group-hover:scale-102 dark:brightness-[2.2] dark:saturate-[1.25] dark:drop-shadow-[0_0_10px_rgba(59,130,246,0.35)]"
                />
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6">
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

              {/* Menu Link with Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setMenuDropdownOpen(true)}
                onMouseLeave={() => setMenuDropdownOpen(false)}
              >
                <Link
                  to="/menu/"
                  className={`inline-flex items-center gap-1 text-sm font-semibold transition-colors ${
                    location.pathname.startsWith('/menu')
                      ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                      : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                  }`}
                >
                  <span>Menu</span>
                  <ChevronDown size={14} className="opacity-70" />
                </Link>

                <AnimatePresence>
                  {menuDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute top-full left-0 mt-2 w-64 p-2 rounded-2xl bg-white dark:bg-[#0c1630] border border-slate-200 dark:border-neutral-800 shadow-xl z-50 space-y-1"
                    >
                      <Link
                        to="/menu/"
                        className="block px-3 py-2 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4]"
                      >
                        All Categories Index
                      </Link>
                      <div className="h-px bg-slate-100 dark:bg-neutral-800 my-1" />
                      <Link
                        to="/menu/bowl-cakes/"
                        className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4]"
                      >
                        Bowl Cakes in Chennai
                      </Link>
                      <Link
                        to="/menu/truffle-delight-brownie-cups/"
                        className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4]"
                      >
                        Truffle Delight Brownie Cups
                      </Link>
                      <Link
                        to="/menu/waffles/"
                        className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4]"
                      >
                        Chocolate Loaded Waffles
                      </Link>
                      <Link
                        to="/menu/choco-laban/"
                        className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4]"
                      >
                        Choco Laban Bowls
                      </Link>
                      <Link
                        to="/menu/stick-waffles-mini-pancakes/"
                        className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-neutral-800 hover:text-[#015de4]"
                      >
                        Stick Waffles &amp; Mini Pancakes
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/about/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === '/about/'
                    ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                    : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                }`}
              >
                Our Story
              </Link>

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

              <Link
                to="/faq/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === '/faq/'
                    ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                    : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                }`}
              >
                FAQs
              </Link>

              <Link
                to="/party-orders/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === '/party-orders/'
                    ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                    : 'text-[#241411] dark:text-slate-100 hover:text-[#015de4]'
                }`}
              >
                Party Orders
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle />

              <Link
                to="/order-online/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#015de4] hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-98 transition-all min-h-[44px]"
              >
                <ShoppingBag size={14} />
                <span>Order Online</span>
              </Link>
            </div>

            {/* Mobile Header Actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-800 dark:text-slate-200 active:scale-95 transition-all"
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-18 left-0 right-0 z-30 lg:hidden bg-white/98 dark:bg-[#070d1e]/98 backdrop-blur-2xl border-b border-slate-200 dark:border-neutral-800 shadow-2xl overflow-y-auto max-h-[85vh] px-6 pt-4 pb-8 space-y-4"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((item) => {
                const isItemActive =
                  item.href === '/menu/'
                    ? location.pathname.startsWith('/menu')
                    : location.pathname === item.href

                return (
                  <div key={item.href}>
                    <Link
                      to={item.href}
                      className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-base font-bold transition-all ${
                        isItemActive
                          ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4]'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60'
                      }`}
                    >
                      {item.label}
                    </Link>

                    {/* Direct One-Tap Category Links under Menu */}
                    {item.href === '/menu/' && (
                      <div className="pl-4 pr-1 py-1 space-y-1 my-1 border-l-2 border-blue-100 dark:border-neutral-800 ml-4">
                        <Link
                          to="/menu/bowl-cakes/"
                          className="min-h-[44px] flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#015de4] hover:bg-blue-50/50 dark:hover:bg-neutral-800/50"
                        >
                          Layered Bowl Cakes (11 flavours)
                        </Link>
                        <Link
                          to="/menu/choco-laban/"
                          className="min-h-[44px] flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#015de4] hover:bg-blue-50/50 dark:hover:bg-neutral-800/50"
                        >
                          Choco Laban Bowls (Kunafa)
                        </Link>
                        <Link
                          to="/menu/waffles/"
                          className="min-h-[44px] flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#015de4] hover:bg-blue-50/50 dark:hover:bg-neutral-800/50"
                        >
                          Chocolate Loaded Waffles
                        </Link>
                        <Link
                          to="/menu/truffle-delight-brownie-cups/"
                          className="min-h-[44px] flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#015de4] hover:bg-blue-50/50 dark:hover:bg-neutral-800/50"
                        >
                          Truffle Delight Cups
                        </Link>
                        <Link
                          to="/menu/stick-waffles-mini-pancakes/"
                          className="min-h-[44px] flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#015de4] hover:bg-blue-50/50 dark:hover:bg-neutral-800/50"
                        >
                          Mini Pancakes &amp; Stick Waffles
                        </Link>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-neutral-800 space-y-2">
              <Link
                to="/order-online/"
                className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#015de4] text-white font-bold text-xs shadow-md active:scale-95 transition-all"
              >
                <ShoppingBag size={15} />
                <span>Order Online</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
