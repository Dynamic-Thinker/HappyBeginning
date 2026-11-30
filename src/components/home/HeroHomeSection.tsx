import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, Sparkles } from 'lucide-react'
import { HeroDecorations } from '../DecorativeElements'
import { SHOP_INFO } from '../../data/happyBeginningData'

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
  const videoRef = useRef<HTMLVideoElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const hasPlayedRef = useRef(false)
  const playPendingRef = useRef(false)
  const inViewRef = useRef(true)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const storeStatus = useStoreStatus()
  const [showEndFrame, setShowEndFrame] = useState(false)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  )

  // Track responsive breakpoint so only one video is ever mounted & downloaded
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    setIsDesktop(mediaQuery.matches)

    const handleResize = (e: MediaQueryListEvent) => {
      if (e.matches !== isDesktop) {
        hasPlayedRef.current = false
        playPendingRef.current = false
        setShowEndFrame(false)
        setIsDesktop(e.matches)
      }
    }

    mediaQuery.addEventListener('change', handleResize)
    return () => mediaQuery.removeEventListener('change', handleResize)
  }, [isDesktop])

  const attemptPlay = () => {
    const video = videoRef.current
    if (hasPlayedRef.current || playPendingRef.current || !inViewRef.current || !video) return

    // A muted inline video can be asked to play before it has fully buffered.
    // The browser keeps the play request pending until playback can begin.
    playPendingRef.current = true
    let playPromise: Promise<void> | undefined

    try {
      playPromise = video.play()
    } catch {
      playPendingRef.current = false
      return
    }

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          playPendingRef.current = false
          hasPlayedRef.current = true
          if (timerRef.current) clearTimeout(timerRef.current)
          setShowEndFrame(false)
        })
        .catch(() => {
          playPendingRef.current = false
          // iOS Low Power Mode / autoplay policy may reject this attempt.
          // Keep interaction listeners active so a later user gesture can retry.
        })
    } else {
      playPendingRef.current = false
    }
  }

  const handleVideoReady = () => {
    attemptPlay()
  }

  const handleVideoPlaying = () => {
    playPendingRef.current = false
    hasPlayedRef.current = true
    if (timerRef.current) clearTimeout(timerRef.current)
    setShowEndFrame(false)
  }

  // Manage 2-second fallback timer, viewport visibility, and iOS interaction unlock
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      if (!hasPlayedRef.current) {
        setShowEndFrame(true)
      }
    }, 3000)

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
        if (entry.isIntersecting && !hasPlayedRef.current) {
          attemptPlay()
        }
      },
      { threshold: 0.25 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    const handleUserInteraction = () => {
      if (!hasPlayedRef.current) {
        attemptPlay()
      }
    }

    window.addEventListener('touchstart', handleUserInteraction, { passive: true })
    window.addEventListener('click', handleUserInteraction)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      observer.disconnect()
      window.removeEventListener('touchstart', handleUserInteraction)
      window.removeEventListener('click', handleUserInteraction)
    }
  }, [isDesktop])

  // Direct Zomato app launch on mobile, web page redirect on desktop
  const handleZomatoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : ''
    const isMobile = /Android|iPhone|iPad|iPod/i.test(userAgent)

    if (isMobile) {
      e.preventDefault()
      const isAndroid = /Android/i.test(userAgent)
      const isIOS = /iPhone|iPad|iPod/i.test(userAgent)

      if (isAndroid) {
        // Direct intent scheme launches the native Zomato Android app or falls back to web
        const intentUrl =
          'intent://www.zomato.com/chennai/happy-beginning-mogappair#Intent;package=com.application.zomato;scheme=https;S.browser_fallback_url=https%3A%2F%2Fwww.zomato.com%2Fchennai%2Fhappy-beginning-mogappair;end;'
        window.location.href = intentUrl
      } else if (isIOS) {
        // iOS custom URL scheme with web fallback
        const appUrl = 'zomato://www.zomato.com/chennai/happy-beginning-mogappair'
        const start = Date.now()
        window.location.href = appUrl
        setTimeout(() => {
          if (Date.now() - start < 1500) {
            window.location.href = SHOP_INFO.zomatoUrl
          }
        }, 700)
      } else {
        window.location.href = SHOP_INFO.zomatoUrl
      }
    }
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#FFFDF9] dark:bg-[#070d1e] hb-decor-stage select-none"
    >
      {/* Background Decorative Layer (Glows & SVG Accents) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Mobile View: High-visibility transparent background video with restored original mild tint & blur */}
        {!isDesktop && (
          <div className="block lg:hidden absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <motion.video
              ref={videoRef}
              poster="/assets/hero/starting_frame.webp"
              preload="auto"
              autoPlay
              playsInline
              muted
              onLoadedData={handleVideoReady}
              onCanPlay={handleVideoReady}
              onCanPlayThrough={handleVideoReady}
              onPlaying={handleVideoPlaying}
              className="absolute left-14 top-25 h-full w-[100vw] sm:w-[85vw] max-w-none object-cover object-[5%_center] scale-105 opacity-100 dark:opacity-95"
            >
              {/* iOS Safari Transparent HEVC */}
              <source src="/assets/hero/dessert_commercial.mov" type='video/mp4; codecs="hvc1"' />
              {/* Android / Chrome Fallback */}
              <source src="/assets/hero/dessert_commercial.webm" type="video/webm" />
            </motion.video>

            {/* Smooth 2s Fallback Ending Frame */}
            <img
              src="/assets/hero/ending_frame.webp"
              alt=""
              aria-hidden="true"
              className={`absolute left-14 top-25 h-full w-[100vw] sm:w-[85vw] max-w-none object-cover object-[5%_center] scale-105 transition-opacity duration-500 ${
                showEndFrame ? 'opacity-100 dark:opacity-95' : 'opacity-0'
              }`}
            />
            {/* Restored original background blur & mild tint from latest commit 
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/70 via-[#FFFDF9]/40 to-[#FFFDF9]/90 dark:from-[#070d1e]/80 dark:via-[#070d1e]/50 dark:to-[#070d1e]/90 backdrop-blur-[0.5px]" />
            */}
          </div>
        )}

        {/* Decorative Assets */}
        <HeroDecorations />
      </div>

      {/* Main Hero Content Container: Divided into two equal visual regions on desktop */}
      <div className="relative z-10 flex-1 flex flex-col justify-between px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-18 sm:pt-20 lg:pt-20 pb-2 sm:pb-6 lg:pb-3 hb-content">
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
                {isDesktop && (
                  <>
                    <video
                      ref={videoRef}
                      poster="/assets/hero/starting_frame.webp"
                      preload="auto"
                      autoPlay
                      playsInline
                      muted
                      onLoadedData={handleVideoReady}
                      onCanPlay={handleVideoReady}
                      onCanPlayThrough={handleVideoReady}
                      onPlaying={handleVideoPlaying}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02] relative z-0"
                    >
                      {/* Safari / Mac / iPadOS HEVC 
                      <source src="/assets/hero/dessert_commercial.mov" type='video/mp4; codecs="hvc1"' />
                       Chrome / Edge / Firefox MP4 */}
                      <source src="/assets/hero/dessert_commercial.mp4" type="video/mp4" />
                    </video>

                    {/* Smooth 2s Fallback Ending Frame */}
                    <img
                      src="/assets/hero/ending_frame.webp"
                      alt=""
                      aria-hidden="true"
                      className={`absolute inset-0 z-10 h-full w-full object-cover pointer-events-none transition-opacity duration-500 ${ showEndFrame ? 'opacity-100' : 'opacity-0' }`}
                    />
                  </>
                )}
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
            className="hidden lg:block absolute top-115 -right-3 sm:-right-12 pointer-events-none select-none z-10"
          >
            <Sparkles
              className="w-7 h-7 sm:w-9 sm:h-9 text-amber-400 fill-none drop-shadow-[0_0_8px_rgba(251,191,36,0.65)]"
            />
          </motion.div>

          {/* Right Visual Region: Hero content (user's position changes preserved) */}
          <div className="relative -mt-29 sm:mt-0 rounded-xl p-4 sm:p-0 space-y-3.5 sm:space-y-4 lg:space-y-3.5 xl:space-y-4.5 text-left py-2 flex flex-col justify-center items-start pl-[1vw] xs:pl-[28vw] sm:pl-[34vw] lg:pl-0 w-full">
            
            {/* Decorative Elements on the Left Side of Texts for Mobile (and right on desktop) */}
            {/* 1. Pink Sparkle Doodle - Mobile: Left of Heading; Desktop: Upper Right Corner */}
            <motion.img
              initial={{ scale: 0, rotate: 10 }}
              animate={{ scale: 1, rotate: -18 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              src="/assets/hb/doodle-sparkle-pink.svg"
              alt=""
              aria-hidden="true"
              className="absolute -left-6 xs:-left-8 top-1 lg:left-auto lg:top-15 lg:-right-8 w-6 h-6 xs:w-7 xs:h-7 sm:w-9 sm:h-9 pointer-events-none select-none z-10 drop-shadow-sm opacity-90"
            />

            {/* 2. Sprinkles / Cupcake Doodle - Mobile: Left of Content; Desktop: Middle Right */}
            <motion.img
              initial={{ scale: 0, rotate: 20 }}
              animate={{ scale: 1, rotate: -25 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              src="/assets/hb/doodle-sprinkles.svg"
              alt=""
              aria-hidden="true"
              className="absolute -left-5 xs:-left-7 top-[52%] lg:left-auto lg:top-1/2 lg:-right-3 sm:right-4 w-6 h-6 xs:w-7 xs:h-7 pointer-events-none select-none z-10 drop-shadow-xs opacity-80"
            />

            {/* 3. Chocolate Chunk - Mobile: Left of CTA Buttons; Desktop: Bottom Right */}
            <motion.img
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              src="/assets/hb/chocolate-chunk.svg"
              alt=""
              aria-hidden="true"
              className="absolute -left-5 xs:-left-7 bottom-3 lg:left-auto lg:-bottom-4 lg:right-3 sm:right-2 w-5 h-5 xs:w-6 xs:h-6 sm:w-6.5 sm:h-6.5 pointer-events-none select-none z-10 opacity-75"
            />
            
            {/* Live Status Pill with Dynamic IST Real-Time Status (Size strictly preserved) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-blue-200/80 dark:border-neutral-700 text-[11px] sm:text-xs font-semibold shadow-xs"
            >
              {storeStatus.isOpen ? (
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse" />
              ) : (
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
              )}
              <span className={storeStatus.isOpen ? 'text-[#015de4] dark:text-[#3b82f6] font-bold' : 'text-rose-600 dark:text-rose-400 font-bold'}>
                {storeStatus.text}
              </span>
            </motion.div>

            {/* Main H1 Headline with Increased Text Size on Mobile */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1
                className="text-[38px] xs:text-[32px] sm:text-4xl lg:text-5xl xl:text-6xl font-black text-[#1E100D] dark:text-white leading-[1.08] tracking-tight drop-shadow-xs"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                A Sweet Start to{' '}
                <span className="font-calligraphy block sm:inline-block text-[#015de4] dark:text-[#3b82f6] text-[48px] xs:text-[44px] sm:text-5xl lg:text-6xl xl:text-7xl font-bold not-italic hover:scale-105 transition-transform origin-left drop-shadow-xs">
                  Every Moment
                </span>
              </h1>
            </motion.div>

            {/* Tagline with Increased Text Size on Mobile */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base xs:text-[17px] sm:text-base lg:text-base xl:text-lg text-[#2E201D] dark:text-slate-100 font-bold leading-relaxed max-w-[280px] xs:max-w-[320px] sm:max-w-md lg:max-w-xl mx-0 drop-shadow-xs"
            >
              Layered 500 ml bowl cakes, crisp chocolate-loaded Belgian waffles and viral Choco Laban bowls, handcrafted with love in<br/>Mogappair East.
            </motion.p>

            {/* Quick Micro Features Pills: Placed below text content on mobile and desktop (maintained same size) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-start lg:justify-start gap-1.5 sm:gap-2 pt-0.5 text-[11px] sm:text-xs font-semibold text-[#241411] dark:text-slate-200"
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-amber-50/90 dark:bg-amber-950/70 border border-amber-200/70 text-amber-800 dark:text-amber-300 shadow-xs backdrop-blur-xs w-fit">
                <span className="text-[10px] font-bold">✓</span> Belgian Waffles
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-pink-50/90 dark:bg-pink-950/70 border border-pink-200/70 text-[#FF4D6D] dark:text-pink-300 shadow-xs backdrop-blur-xs w-fit">
                <span className="text-[10px] font-bold">✓</span> Viral Choco Laban
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-blue-50/90 dark:bg-blue-950/70 border border-blue-200/70 text-[#015de4] dark:text-[#3b82f6] shadow-xs backdrop-blur-xs w-fit">
                <span className="text-[10px] font-bold">✓</span> 500 ml Bowl Cakes
              </span>
            </motion.div>

            {/* Desktop Action Buttons in content flow (Desktop-only; on mobile placed at bottom-right above ribbon) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="hidden lg:flex flex-row items-center justify-start gap-4 pt-2 w-auto"
            >
              <Link
                to="/menu/"
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white border border-[#015de4] text-[#015de4] hover:border-[#015de4] hover:text-white font-bold text-sm shadow-lg shadow-blue-500/25 active:scale-95 transition-colors duration-300 w-fit"
              >
                {/* Sliding Cobalt Blue Fill Layer */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#015de4] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
                <span className="relative z-10">Explore Full Menu</span>
                <ArrowRight size={16} className="relative z-10" />
              </Link>

              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handleZomatoClick}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white border border-[#015de4] text-[#015de4] hover:border-[#E23744] hover:text-white font-bold text-sm shadow-md shadow-blue-500/20 active:scale-95 transition-colors duration-300 w-fit"
              >
                {/* Sliding Zomato Red Fill Layer */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#E23744] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
                <span className="relative z-10">Order on Zomato</span>
                <ShoppingBag
                  size={16}
                  className="relative z-10 text-[#E23744] group-hover:text-white transition-colors duration-300"
                />
              </a>
            </motion.div>

          </div>
        </div>

        {/* Mobile View: Redirect buttons placed at the bottom right (above the ribbon), both exact same size with matching section colors */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex lg:hidden flex-col items-start gap-1.5 pt-1 pb-1 pr-2 z-20 w-full"
        >
          <div className="flex flex-col items-end gap-1.5">
            <Link
              to="/menu/"
              onTouchStart={() => {}}
              className="w-[152px] h-[36px] inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#015de4] text-[#015de4] active:bg-[#015de4] active:border-[#015de4] active:text-white font-bold text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer select-none [-webkit-tap-highlight-color:transparent]"
            >
              <span>Explore Full Menu</span>
              <ArrowRight size={14} />
            </Link>
            
            <a
              href={SHOP_INFO.zomatoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={handleZomatoClick}
              onTouchStart={() => {}}
              className="group w-[152px] h-[36px] inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#015de4] text-[#015de4] active:bg-[#E23744] active:border-[#E23744] active:text-white font-bold text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer select-none [-webkit-tap-highlight-color:transparent]"
            >
              <span>Order on Zomato</span>
              <ShoppingBag
                size={14}
                className="text-[#E23744] group-active:text-white transition-colors"
              />
            </a>
          </div>
        </motion.div>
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
