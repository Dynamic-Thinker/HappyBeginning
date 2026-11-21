import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, Sparkles, Phone, ChevronDown } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { SHOP_INFO } from '../data/happyBeginningData'

interface NavbarProps {
  scrollY?: any
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu/' },
  { label: 'Our Story', href: '/about/' },
  { label: 'Find Us', href: '/locations/mogappair-east/' },
  { label: 'FAQs', href: '/faq/' },
  { label: 'Party Orders', href: '/party-orders/' },
]

export default function Navbar({ scrollY }: NavbarProps) {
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

  // Close menus on route change or resize
  useEffect(() => {
    setMobileOpen(false)
    setMenuDropdownOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-white/95 dark:bg-black/95 backdrop-blur-md shadow-md border-b border-blue-100/60 dark:border-neutral-800'
            : 'py-5 bg-white/85 dark:bg-black/85 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#015de4] rounded-xl"
            >
              <img
                src="/assets/logo/logo.svg"
                alt="Happy Beginning Logo"
                className="w-10 h-10 object-contain drop-shadow-sm rounded-full bg-white p-0.5 border border-blue-100 group-hover:scale-105 transition-transform"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/logo.svg'
                }}
              />
              <div className="flex flex-col">
                <span
                  className="font-black text-xl tracking-tight text-slate-900 dark:text-white leading-none group-hover:text-[#015de4] transition-colors"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Happy Beginning
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#015de4] dark:text-[#3b82f6] mt-0.5">
                  Mogappair East • Chennai
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link
                to="/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === '/'
                    ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#015de4]'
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
                      : 'text-slate-700 dark:text-slate-300 hover:text-[#015de4]'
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
                      className="absolute top-full left-0 mt-2 w-64 p-2 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xl z-50 space-y-1"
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
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#015de4]'
                }`}
              >
                Our Story
              </Link>

              <Link
                to="/locations/mogappair-east/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname.startsWith('/locations')
                    ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#015de4]'
                }`}
              >
                Find Us
              </Link>

              <Link
                to="/faq/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === '/faq/'
                    ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#015de4]'
                }`}
              >
                FAQs
              </Link>

              <Link
                to="/party-orders/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === '/party-orders/'
                    ? 'text-[#015de4] dark:text-[#3b82f6] font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#015de4]'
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#015de4] hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-98 transition-all"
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
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-800 dark:text-slate-200 active:scale-95 transition-all"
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
            className="fixed top-18 left-0 right-0 z-30 lg:hidden bg-white/98 dark:bg-black/98 backdrop-blur-2xl border-b border-slate-200 dark:border-neutral-800 shadow-2xl overflow-hidden px-6 pt-4 pb-8 space-y-4"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                    location.pathname === item.href
                      ? 'bg-blue-50 dark:bg-neutral-800 text-[#015de4]'
                      : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-neutral-800 space-y-2">
              <Link
                to="/order-online/"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#015de4] text-white font-bold text-xs shadow-md active:scale-95 transition-all"
              >
                <ShoppingBag size={15} />
                <span>Order Online (Zomato / District)</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
