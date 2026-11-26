import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, Sparkles } from 'lucide-react'
import { HeroDecorations } from '../DecorativeElements'
import { SHOP_INFO } from '../../data/happyBeginningData'
import { Skeleton } from '../Skeleton'

function useStoreStatus() {
  const calculateStatus = () => {
    const now = new Date()
    // Calculate current time in IST (UTC + 5:30)
    const utc = now.getTime() + now.getTimezoneOffset() * 60000
    const ist = new Date(utc + 3600000 * 5.5)
    const hours = ist.getHours()
    const minutes = ist.getMinutes()
    const totalMinutes = hours * 60 + minutes

    // 2:00 PM is 14:00 (840 minutes); 11:00 PM is 23:00 (1380 minutes)
    const isOpen = totalMinutes >= 14 * 60 && totalMinutes < 23 * 60

    return {
      isOpen,
      text: isOpen ? 'Open Now • Closes 11:00 PM' : 'Closed Now • Opens 2:00 PM',
      hoursDisplay: '2:00 PM – 11:00 PM',
    }
  }

  const [status, setStatus] = useState(calculateStatus)

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(calculateStatus())
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  return status
}

export default function HeroHomeSection() {
  const videoDesktopRef = useRef<HTMLVideoElement>(null)
  const videoMobileRef = useRef<HTMLVideoElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const storeStatus = useStoreStatus()
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  // Play video whenever Hero enters view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (videoDesktopRef.current) {
            videoDesktopRef.current.play().catch(() => {})
          }
          if (videoMobileRef.current) {
            videoMobileRef.current.play().catch(() => {})
          }
        }
      },
      { threshold: 0.25 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#FFFDF9] dark:bg-[#070d1e] hb-decor-stage select-none"
    >
      {/* Background Decorative Layer (Glows & SVG Accents) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Mobile View: High-visibility transparent background video */}
        <div className="block lg:hidden absolute inset-0 w-full h-full overflow-hidden">
          <video
            ref={videoMobileRef}
            src="/assets/hero/dessert_commercial.mp4"
            autoPlay
            playsInline
            muted
            loop
            className="w-full h-full object-cover opacity-75 dark:opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/70 via-[#FFFDF9]/40 to-[#FFFDF9]/90 dark:from-[#070d1e]/80 dark:via-[#070d1e]/50 dark:to-[#070d1e]/90 backdrop-blur-[0.5px]" />
        </div>

        {/* Decorative Assets */}
        <HeroDecorations />

        {/* Soft Ambient Pastel Glows */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-blue-300/15 dark:bg-blue-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-pink-300/15 dark:bg-pink-600/10 blur-3xl pointer-events-none" />
      </div>

      {/* Main Hero Content Container: Divided into two equal visual regions on desktop */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-20 lg:pt-20 pb-6 lg:pb-3 hb-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-14 items-center my-auto w-full">
          
          {/* Left Visual Region: Video occupying the left division matching user's red box dimensions on desktop */}
          <div className="hidden lg:flex items-center justify-center w-full py-1 relative">
            {/* Ambient soft glow diffusion behind video edges and corners */}
            <div className="absolute w-[94%] max-w-[500px] xl:max-w-[960px] aspect-[1.02/1] rounded-[2.8rem] bg-gradient-to-tr from-amber-200/40 via-[#FFF8EE]/60 to-blue-200/35 dark:from-blue-900/30 dark:via-[#0c1630]/60 dark:to-pink-900/25 blur-3xl pointer-events-none" />

            {/* Video container with sprinkle at top-left corner (outside the video) */}
            <div className="relative w-full max-w-[480px] xl:max-w-[930px] max-h-[calc(100svh-11rem)] aspect-[1.02/1]">
              
              {/* Sprinkle placed at video's top-left corner, outside the video */}
              <img
                src="/assets/hb/doodle-sprinkles.svg"
                alt=""
                aria-hidden="true"
                className="absolute -top-6 -left-6 sm:-top-7 sm:-left-7 w-12 h-12 sm:w-14 sm:h-14 z-30 pointer-events-none drop-shadow-md -rotate-60 select-none"
              />

              <div className="relative w-full h-full rounded-[2.5rem] lg:rounded-[2.8rem] overflow-hidden flex items-center justify-center shadow-[0_24px_56px_rgba(1,93,228,0.14),0_12px_24px_rgba(0,0,0,0.06)] bg-slate-200/80 dark:bg-slate-800/80">
                {!isVideoLoaded && (
                  <Skeleton className="absolute inset-0 w-full h-full rounded-[2.5rem] lg:rounded-[2.8rem] z-10" />
                )}
                <video
                  ref={videoDesktopRef}
                  src="/assets/hero/dessert_commercial.mp4"
                  autoPlay
                  playsInline
                  muted
                  onLoadedData={() => setIsVideoLoaded(true)}
                  className={`w-full h-full object-cover transition-all duration-700 hover:scale-[1.02] ${
                    isVideoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            </div>
          </div>
          <motion.div
            initial={{ scale: 0, rotate: -15, opacity: 0 }}
            animate={{
              scale: [1, 1.15, 1],
              rotate:[15, 25, 15],
              opacity: [0.85, 1, 0.85],
            }}
            transition={{
              scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
              rotate: { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
              opacity: { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
            }}
            className="absolute top-115 -right-3 sm:-right-12 pointer-events-none select-none z-10"
          >
            <Sparkles
              className="w-7 h-7 sm:w-9 sm:h-9 text-amber-400 fill-none drop-shadow-[0_0_8px_rgba(251,191,36,0.65)]"
            />
          </motion.div>

          {/* Right Visual Region: Hero content positioned centrally within the right region */}
          <div className="relative space-y-4 lg:space-y-3.5 xl:space-y-4.5 text-center lg:text-left py-2 flex flex-col justify-center lg:items-start items-center">
            
            {/* Decorative Sparkles in Right Division (different size, position, and orientation) */}
            {/* 1. Medium Pink Sparkle - Upper Right Corner */}
            <motion.img
              initial={{ scale: 0, rotate: 10 }}
              animate={{ scale: 1, rotate: -18 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              src="/assets/hb/doodle-sparkle-pink.svg"
              alt=""
              aria-hidden="true"
              className="absolute top-15 -right-3 sm:-right-8 w-7 h-7 sm:w-9 sm:h-9 pointer-events-none select-none z-10 drop-shadow-sm opacity-95"
            />

            {/* 2. Medium-Small Blue Sparkle - Middle Right near features */}
            <motion.img
              initial={{ scale: 0, rotate: 20 }}
              animate={{ scale: 1, rotate: -30 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              src="/assets/hb/cupcake-line-art.svg"
              alt=""
              aria-hidden="true"
              className="absolute top-1/2 -right-3 sm:right-4 w-6 h-6 sm:w-7 sm:h-7 pointer-events-none select-none z-10 drop-shadow-xs opacity-85"
            />

            {/* 3. Small Pink Sparkle - Bottom Right near buttons */}
            <motion.img
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 25 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              src="/assets/hb/doodle-sparkle-pink.svg"
              alt=""
              aria-hidden="true"
              className="absolute -bottom-4 right-3 sm:right-2 w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 pointer-events-none select-none z-10 opacity-75"
            />
            
            {/* Live Status Pill with Dynamic IST Real-Time Status */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-blue-200/80 dark:border-neutral-700 text-xs font-semibold shadow-sm"
            >
              {storeStatus.isOpen ? (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              ) : (
                <span className="w-2 h-2 rounded-full bg-rose-500" />
              )}
              <span className={storeStatus.isOpen ? 'text-[#015de4] dark:text-[#3b82f6] font-bold' : 'text-rose-600 dark:text-rose-400 font-bold'}>
                {storeStatus.text}
              </span>
            </motion.div>

            {/* Main H1 Headline with Calligraphy Flourish */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1
                className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black text-[#1E100D] dark:text-white leading-[1.08] tracking-tight drop-shadow-xs"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                A Sweet Start to{' '}
                <span className="font-calligraphy block sm:inline-block text-[#015de4] dark:text-[#3b82f6] text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold not-italic hover:scale-105 transition-transform origin-left drop-shadow-xs">
                  Every Moment
                </span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base lg:text-base xl:text-lg text-[#2E201D] dark:text-slate-100 font-bold leading-relaxed max-w-xl mx-auto lg:mx-0 drop-shadow-xs"
            >
              Layered 500 ml bowl cakes, crisp chocolate-loaded Belgian waffles and viral Choco Laban bowls, handcrafted with love in Mogappair East.
            </motion.p>

            {/* Quick Micro Features Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs font-semibold text-[#241411] dark:text-slate-200"
            >
              <span className="px-3 py-1 rounded-full bg-blue-50/90 dark:bg-blue-950/70 border border-blue-200/70 text-[#015de4] dark:text-[#3b82f6] shadow-xs backdrop-blur-xs">
                ✓ 500 ml Bowl Cakes
              </span>
              <span className="px-3 py-1 rounded-full bg-pink-50/90 dark:bg-pink-950/70 border border-pink-200/70 text-[#FF4D6D] dark:text-pink-300 shadow-xs backdrop-blur-xs">
                ✓ Authentic Choco Laban
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50/90 dark:bg-amber-950/70 border border-amber-200/70 text-amber-800 dark:text-amber-300 shadow-xs backdrop-blur-xs">
                ✓ Fresh Belgian Waffles
              </span>
            </motion.div>

            {/* Primary Action Buttons: Explore Full Menu & Order on Zomato */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <Link
                to="/menu/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
              >
                <span>Explore Full Menu</span>
                <ArrowRight size={16} />
              </Link>
              
              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#E23744] hover:bg-[#c92834] text-white font-bold text-sm shadow-md shadow-red-500/20 active:scale-95 transition-all"
              >
                <ShoppingBag size={16} />
                <span>Order on Zomato</span>
              </a>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Continuous Scrolling Brand Word Ribbon at Bottom */}
      <div className="shrink-0 w-full overflow-hidden border-y border-blue-200/50 dark:border-neutral-800 bg-blue-50/90 dark:bg-neutral-950/80 py-2.5 backdrop-blur-md">
        <div className="animate-marquee flex items-center space-x-8 text-xs sm:text-sm font-black uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
          <div className="flex items-center space-x-8 shrink-0">
            <span>bowl cakes • waffles • choco laban • brownie cups • happy beginning</span>
            <span className="text-[#FF4D6D]">★</span>
            <span>a sweet start to every moment • mogappair east • pure indulgence</span>
            <span className="text-[#F59E0B]">★</span>
            <span>freshly pressed • live dessert kitchen • 2 pm – 11 pm daily</span>
            <span className="text-[#FF4D6D]">★</span>
          </div>
          <div className="flex items-center space-x-8 shrink-0" aria-hidden="true">
            <span>bowl cakes • waffles • choco laban • brownie cups • happy beginning</span>
            <span className="text-[#FF4D6D]">★</span>
            <span>a sweet start to every moment • mogappair east • pure indulgence</span>
            <span className="text-[#F59E0B]">★</span>
            <span>freshly pressed • live dessert kitchen • 2 pm – 11 pm daily</span>
            <span className="text-[#FF4D6D]">★</span>
          </div>
        </div>
      </div>
    </section>
  )
}
