import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Heart } from 'lucide-react'

interface HeroSlide0Props {
  isActive: boolean
  contentRef?: React.Ref<HTMLDivElement>
}

export default function HeroSlide0({ isActive, contentRef }: HeroSlide0Props) {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Play video each and every time the hero section is reached
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isActive) {
      video.currentTime = 0
      const playPromise = video.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback
        })
      }
    } else {
      video.pause()
    }
  }, [isActive])

  return (
    <div className="relative h-full w-full flex flex-col justify-between overflow-hidden bg-[#FFFDF9] dark:bg-[#070d1e]">
      
      {/* Background Ambience & Video */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        {/* Mobile: Centered 9:16 Video Background */}
        <div className="block lg:hidden w-full h-full relative flex items-center justify-center">
          <video
            ref={videoRef}
            src="/assets/hero/dessert_commercial.mp4"
            playsInline
            muted
            className="w-auto h-full max-h-[100svh] aspect-[9/16] object-cover opacity-25 dark:opacity-20 scale-105"
            onEnded={(e) => {
              // Stand still on the final frame
              e.currentTarget.pause()
            }}
          />
          {/* Subtle gradient overlay to ensure text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/85 via-[#FFFDF9]/60 to-[#FFFDF9]/95 dark:from-[#070d1e]/85 dark:via-[#070d1e]/60 dark:to-[#070d1e]/95" />
        </div>

        {/* Desktop: Video on the left with clean cream background */}
        <div className="hidden lg:grid grid-cols-12 w-full h-full max-w-7xl mx-auto px-8 items-center">
          <div className="col-span-5 flex items-center justify-center h-full py-20">
            <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 dark:border-neutral-800 bg-white">
              <video
                ref={videoRef}
                src="/assets/hero/dessert_commercial.mp4"
                playsInline
                muted
                className="w-full h-full object-cover"
                onEnded={(e) => {
                  e.currentTarget.pause()
                }}
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md text-[10px] font-bold tracking-wider text-[#015de4] uppercase shadow-sm">
                Crafted Live
              </div>
            </div>
          </div>
          <div className="col-span-7" />
        </div>

        {/* Soft Decorative Pastel Gradients */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-blue-300/15 dark:bg-blue-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-pink-300/15 dark:bg-pink-600/10 blur-3xl pointer-events-none" />
      </div>

      {/* Main Hero Scrollable Content Container (Middle vertically) */}
      <div
        ref={contentRef}
        className="relative z-10 flex-1 overflow-y-auto scrollbar-none flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-20 pb-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
          
          {/* Mobile: Centered; Desktop: Aligned next to video */}
          <div className="lg:col-span-7 lg:col-start-6 space-y-5 text-center lg:text-left py-4">
            
            {/* Live Status Pill with Butter Yellow / Pink Accents */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-amber-200/80 dark:border-neutral-700 text-xs font-bold text-[#241411] dark:text-amber-300 shadow-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D6D] animate-ping" />
              <span className="w-2 h-2 rounded-full bg-[#015de4] -ml-3.5" />
              <span className="text-[#015de4] dark:text-[#3b82f6]">Open 2:00 PM – 11:00 PM</span>
              <span className="text-amber-500">•</span>
              <span className="text-xs text-[#604E4B] dark:text-slate-300">Mogappair East</span>
            </motion.div>

            {/* Main H1 Headline with Calligraphy Flourish */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1
                className="text-4xl sm:text-6xl lg:text-6xl font-black text-[#1E100D] dark:text-white leading-[1.08] tracking-tight"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                A Sweet Start to{' '}
                <span className="font-calligraphy block sm:inline-block text-[#015de4] dark:text-[#3b82f6] text-5xl sm:text-6xl lg:text-7xl font-bold not-italic hover:scale-105 transition-transform origin-left">
                  Every Moment
                </span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base lg:text-lg text-[#3E2F2C] dark:text-slate-200 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Layered 500 ml bowl cakes, crisp chocolate-loaded Belgian waffles and viral Choco Laban bowls, handcrafted with love in Mogappair East.
            </motion.p>

            {/* Quick Micro Features Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs font-semibold text-[#241411] dark:text-slate-200"
            >
              <span className="px-3 py-1 rounded-full bg-blue-50/80 dark:bg-blue-950/60 border border-blue-200/60 text-[#015de4] dark:text-[#3b82f6]">
                ✓ 500 ml Bowl Cakes
              </span>
              <span className="px-3 py-1 rounded-full bg-pink-50/80 dark:bg-pink-950/60 border border-pink-200/60 text-[#FF4D6D] dark:text-pink-300">
                ✓ Authentic Choco Laban
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50/80 dark:bg-amber-950/60 border border-amber-200/60 text-amber-700 dark:text-amber-300">
                ✓ Fresh Belgian Waffles
              </span>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/90 dark:bg-neutral-900/90 hover:bg-white text-[#241411] dark:text-white font-bold text-sm border border-slate-200 dark:border-neutral-700 shadow-sm active:scale-95 transition-all"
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

    </div>
  )
}
