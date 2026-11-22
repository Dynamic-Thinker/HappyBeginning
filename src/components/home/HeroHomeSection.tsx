import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Heart } from 'lucide-react'
import { HeroDecorations } from '../DecorativeElements'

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

  // Play video whenever Hero enters view and pause when exited
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (videoDesktopRef.current) {
            videoDesktopRef.current.currentTime = 0
            videoDesktopRef.current.play().catch(() => {})
          }
          if (videoMobileRef.current) {
            videoMobileRef.current.currentTime = 0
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
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-transparent lg:bg-[#FFFDF9] lg:dark:bg-[#070d1e] hb-decor-stage select-none"
    >
      {/* Background Video Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Mobile View: High-visibility transparent full background video */}
        <div className="block lg:hidden absolute inset-0 w-full h-full overflow-hidden">
          <video
            ref={videoMobileRef}
            src="/assets/hero/dessert_commercial.mp4"
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover opacity-80 dark:opacity-70 scale-105"
            onEnded={(e) => {
              e.currentTarget.pause()
            }}
          />
          {/* Subtle gradient overlay to ensure perfect text contrast without muting the video */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/60 via-[#FFFDF9]/30 to-[#FFFDF9]/80 dark:from-[#070d1e]/70 dark:via-[#070d1e]/40 dark:to-[#070d1e]/85 backdrop-blur-[0.5px]" />
        </div>

        {/* Desktop View: Seamless left ambient background video, no border, no shadow, no badge */}
        <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-1/2 h-full overflow-hidden">
          <video
            ref={videoDesktopRef}
            src="/assets/hero/dessert_commercial.mp4"
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
            onEnded={(e) => {
              e.currentTarget.pause()
            }}
          />
          {/* Smooth gradient blend transitioning seamlessly into the right page background */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFFDF9]/30 to-[#FFFDF9] dark:via-[#070d1e]/40 dark:to-[#070d1e]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF9] via-transparent to-[#FFFDF9]/40 dark:from-[#070d1e] dark:to-[#070d1e]/40" />
        </div>

        {/* Decorative Assets from AGENT-INSTRUCTIONS.md */}
        <HeroDecorations />

        {/* Soft Ambient Pastel Glows */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-blue-300/15 dark:bg-blue-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-pink-300/15 dark:bg-pink-600/10 blur-3xl pointer-events-none" />
      </div>

      {/* Main Hero Content Container (Middle vertically) */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-20 pb-6 hb-content">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
          
          {/* Mobile: Centered Vertically & Horizontally; Desktop: Clean layout next to ambient video */}
          <div className="lg:col-span-7 lg:col-start-6 space-y-5 text-center lg:text-left py-4">
            
            {/* Live Status Pill with Dynamic IST Real-Time Status & Original Green Pulsing Dot */}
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
              <span className="text-amber-500">•</span>
              <span className="text-xs text-[#604E4B] dark:text-slate-300 font-medium">Mogappair East</span>
            </motion.div>

            {/* Main H1 Headline with Calligraphy Flourish */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1
                className="text-4xl sm:text-6xl lg:text-6xl font-black text-[#1E100D] dark:text-white leading-[1.08] tracking-tight drop-shadow-xs"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                A Sweet Start to{' '}
                <span className="font-calligraphy block sm:inline-block text-[#015de4] dark:text-[#3b82f6] text-5xl sm:text-6xl lg:text-7xl font-bold not-italic hover:scale-105 transition-transform origin-left drop-shadow-xs">
                  Every Moment
                </span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base lg:text-lg text-[#2E201D] dark:text-slate-100 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 drop-shadow-xs"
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

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <Link
                to="/menu/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
              >
                <span>Explore Full Menu</span>
                <ArrowRight size={16} />
              </Link>
              
              <Link
                to="/about/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/90 dark:bg-neutral-900/90 hover:bg-white text-[#241411] dark:text-white font-bold text-sm border border-slate-200 dark:border-neutral-700 shadow-sm active:scale-95 transition-all backdrop-blur-sm"
              >
                <Heart size={15} className="text-[#FF4D6D] fill-[#FF4D6D]" />
                <span>Our Story</span>
              </Link>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Fixed Scrolling Brand Word Strip at Bottom */}
      <div className="shrink-0 w-full overflow-hidden border-y border-blue-200/50 dark:border-neutral-800 bg-blue-50/90 dark:bg-neutral-950/80 py-2.5 backdrop-blur-md">
        <div className="flex w-max animate-marquee space-x-8 text-xs sm:text-sm font-black uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
          <span>bowl cakes • waffles • choco laban • brownie cups • happy beginning</span>
          <span className="text-[#FF4D6D]">★</span>
          <span>a sweet start to every moment • mogappair east • pure indulgence</span>
          <span className="text-[#F59E0B]">★</span>
          <span>freshly pressed • live dessert kitchen • 2 pm – 11 pm daily</span>
          <span className="text-[#FF4D6D]">★</span>
          <span>bowl cakes • waffles • choco laban • brownie cups • happy beginning</span>
          <span className="text-[#015de4]">★</span>
          <span>a sweet start to every moment • mogappair east • pure indulgence</span>
        </div>
      </div>
    </section>
  )
}
