import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, MapPin, ChevronRight, ChevronLeft, ShoppingBag } from 'lucide-react'
import { SHOP_INFO, BESTSELLER_ITEMS } from '../data/happyBeginningData'

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const isAutoPlayingRef = useRef(true)

  // Auto-cycle through hero signature dishes every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isAutoPlayingRef.current) return
      setActiveSlide((prev) => (prev + 1) % BESTSELLER_ITEMS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  // Sync carousel scroll position when activeSlide changes
  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const cardWidth = el.offsetWidth
    el.scrollTo({
      left: activeSlide * cardWidth,
      behavior: 'smooth',
    })
  }, [activeSlide])

  const handleManualSlide = (idx: number) => {
    isAutoPlayingRef.current = false
    setActiveSlide(idx)
    setTimeout(() => {
      isAutoPlayingRef.current = true
    }, 7000)
  }

  const handleScroll = () => {
    const el = carouselRef.current
    if (!el) return
    const index = Math.round(el.scrollLeft / el.offsetWidth)
    if (index !== activeSlide && index >= 0 && index < BESTSELLER_ITEMS.length) {
      setActiveSlide(index)
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-8 overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-blue-400/10 dark:bg-blue-600/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-indigo-400/10 dark:bg-indigo-600/10 blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Brand Story, Tagline & Direct CTAs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-10">
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/50 text-xs font-semibold text-[#015de4] dark:text-[#3b82f6] shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open 2:00 PM – 11:00 PM • Pari Salai, Mogappair East</span>
            </motion.div>

            {/* Main Heading H1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            >
              <h1
                className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white leading-[1.08] tracking-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                A Sweet Start to{' '}
                <span className="text-[#015de4] dark:text-[#3b82f6] italic relative inline-block">
                  Every Moment
                  <span className="absolute bottom-1.5 left-0 right-0 h-2 bg-blue-100/60 dark:bg-blue-900/30 -z-1 rounded-sm" />
                </span>
              </h1>
            </motion.div>

            {/* Hero Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl font-light leading-relaxed mx-auto lg:mx-0"
            >
              Layered bowl cakes, chocolate-loaded waffles and creamy laban bowls, made with care in Mogappair East, Chennai.
            </motion.p>

            {/* Primary Order Redirection CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              {/* Order on Zomato */}
              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#E23744] hover:bg-[#c92834] text-white text-base font-bold shadow-lg shadow-red-500/25 active:scale-98 transition-all duration-150"
              >
                <ShoppingBag size={18} />
                <span>Order on Zomato</span>
              </a>

              {/* Order on District */}
              <a
                href={SHOP_INFO.districtUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#1C1C24] dark:bg-[#2A2B36] hover:bg-black text-white text-base font-bold shadow-lg shadow-black/20 active:scale-98 transition-all duration-150 border border-white/10"
              >
                <Sparkles size={18} className="text-amber-400" />
                <span>Order on District</span>
              </a>

              {/* View Menu Button */}
              <Link
                to="/menu/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-[#015de4] dark:text-[#3b82f6] text-base font-bold border border-blue-200 dark:border-blue-800/60 active:scale-98 transition-all duration-150"
              >
                <span>Explore Menu</span>
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Quick Micro Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs text-slate-500 dark:text-slate-400 font-medium"
            >
              <span className="flex items-center gap-1.5">
                <span className="text-[#015de4] dark:text-[#3b82f6]">✓</span> 500 ml Layered Bowl Cakes
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#015de4] dark:text-[#3b82f6]">✓</span> Authentic Choco Laban
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#015de4] dark:text-[#3b82f6]">✓</span> In-store Takeaway &amp; Online Delivery
              </span>
            </motion.div>
          </div>

          {/* Right Column: Buttery-Smooth Signature Dessert Showcase (5 Cols) */}
          <div className="lg:col-span-5 relative w-full">
            <div className="relative mx-auto max-w-md sm:max-w-lg lg:max-w-none">
              
              {/* Outer Decorative Glow Card */}
              <div className="relative rounded-3xl p-3 bg-gradient-to-b from-blue-100/70 via-blue-50/40 to-transparent dark:from-blue-950/40 dark:via-neutral-900/40 dark:to-transparent border border-blue-100 dark:border-blue-900/40 shadow-xl">
                
                {/* Horizontal Snap Track */}
                <div
                  ref={carouselRef}
                  onScroll={handleScroll}
                  className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none rounded-2xl"
                  style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
                >
                  {BESTSELLER_ITEMS.map((item, idx) => (
                    <div
                      key={item.id}
                      className="w-full shrink-0 snap-center relative rounded-2xl overflow-hidden bg-white dark:bg-neutral-900"
                    >
                      {/* Product Image Frame */}
                      <div className="relative h-64 sm:h-76 md:h-84 overflow-hidden bg-slate-100 dark:bg-neutral-800 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-center transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                          }}
                        />

                        {/* Badge Tag */}
                        {item.badge && (
                          <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-[#015de4] text-white shadow-md">
                            {item.badge}
                          </div>
                        )}

                        {/* Price Badge */}
                        <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-xl bg-black/80 backdrop-blur-md text-white font-extrabold text-sm shadow-md">
                          {item.priceDisplay}
                        </div>
                      </div>

                      {/* Product Caption Bar */}
                      <div className="p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-bold text-lg text-slate-900 dark:text-white truncate">
                            {item.name}
                          </h3>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-[#015de4] dark:text-[#3b82f6] shrink-0">
                            In-store
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Carousel Controls & Dots */}
                <div className="mt-3 px-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {BESTSELLER_ITEMS.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => handleManualSlide(dotIdx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          activeSlide === dotIdx
                            ? 'w-6 bg-[#015de4]'
                            : 'w-2 bg-slate-300 dark:bg-neutral-700 hover:bg-slate-400'
                        }`}
                        aria-label={`Go to slide ${dotIdx + 1}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleManualSlide((activeSlide - 1 + BESTSELLER_ITEMS.length) % BESTSELLER_ITEMS.length)}
                      className="w-8 h-8 rounded-full bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-neutral-700 flex items-center justify-center hover:bg-slate-50 active:scale-95 transition-all shadow-xs"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleManualSlide((activeSlide + 1) % BESTSELLER_ITEMS.length)}
                      className="w-8 h-8 rounded-full bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-neutral-700 flex items-center justify-center hover:bg-slate-50 active:scale-95 transition-all shadow-xs"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scrolling Brand Word Strip (from PDF Section 1 & 3) */}
      <div className="mt-12 w-full overflow-hidden border-y border-blue-100 dark:border-neutral-800 bg-blue-50/70 dark:bg-neutral-900/60 py-3">
        <div className="flex w-max animate-marquee space-x-8 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
          <span>bowl cakes • waffles • laban • sweet moments • happy beginning</span>
          <span>•</span>
          <span>a sweet start to every moment • mogappair east • artisanal indulgence</span>
          <span>•</span>
          <span>bowl cakes • waffles • laban • sweet moments • happy beginning</span>
          <span>•</span>
          <span>a sweet start to every moment • mogappair east • artisanal indulgence</span>
        </div>
      </div>
    </section>
  )
}
