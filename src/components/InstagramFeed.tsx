import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Instagram,
  Play,
  ExternalLink,
} from 'lucide-react'
import { getAllReelDisplayData, ReelDisplayData } from '../utils/instagramReelsService'
import InstagramModal from './InstagramModal'
import { SkeletonImage } from './Skeleton'

export default function InstagramFeed() {
  const allReels = useMemo(() => getAllReelDisplayData(), [])
  const [activeReel, setActiveReel] = useState<ReelDisplayData | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Desktop Vertical Tracks Ref & Animation State
  const desktopContainerRef = useRef<HTMLDivElement>(null)
  const desktopTrackRef = useRef<HTMLDivElement>(null)
  const isDesktopPausedRef = useRef(false)
  const desktopScrollOffsetRef = useRef(0)
  const desktopHalfHeightRef = useRef(0)
  const desktopLastTimeRef = useRef<number | null>(null)
  const desktopResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Mobile Filmstrip Horizontal Track Ref & Animation State
  const mobileContainerRef = useRef<HTMLDivElement>(null)
  const mobileTrackRef = useRef<HTMLDivElement>(null)
  const isMobilePausedRef = useRef(false)
  const mobileScrollOffsetRef = useRef(0)
  const mobileHalfWidthRef = useRef(0)
  const mobileLastTimeRef = useRef<number | null>(null)
  const mobileResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const mobileTouchStartXRef = useRef(0)
  const isMobileTouchActiveRef = useRef(false)
  const mobileVelocityRef = useRef(0)
  const mobileLastTouchTimeRef = useRef(0)
  const mobileMomentumAnimIdRef = useRef<number | null>(null)

  // Open modal for selected Reel
  const handleOpenReel = useCallback((reel: ReelDisplayData) => {
    setActiveReel(reel)
    setIsModalOpen(true)
  }, [])

  // Transition to next reel (for swipe left on mobile)
  const handleNextReel = useCallback(() => {
    if (!activeReel || allReels.length === 0) return
    const currentIndex = allReels.findIndex((r) => r.id === activeReel.id)
    const nextIndex = (currentIndex + 1) % allReels.length
    setActiveReel(allReels[nextIndex])
  }, [activeReel, allReels])

  // Transition to previous reel (for swipe right on mobile)
  const handlePrevReel = useCallback(() => {
    if (!activeReel || allReels.length === 0) return
    const currentIndex = allReels.findIndex((r) => r.id === activeReel.id)
    const prevIndex = (currentIndex - 1 + allReels.length) % allReels.length
    setActiveReel(allReels[prevIndex])
  }, [activeReel, allReels])

  // Measure track dimensions for seamless continuous loops
  const updateMetrics = useCallback(() => {
    if (desktopTrackRef.current) {
      desktopHalfHeightRef.current = desktopTrackRef.current.scrollHeight / 2
    }
    if (mobileTrackRef.current) {
      mobileHalfWidthRef.current = mobileTrackRef.current.scrollWidth / 2
    }
  }, [])

  useEffect(() => {
    updateMetrics()
    window.addEventListener('resize', updateMetrics)
    return () => window.removeEventListener('resize', updateMetrics)
  }, [updateMetrics])

  // Continuous Circular Auto-Scrolling for Desktop (Vertical)
  useEffect(() => {
    let animId: number
    const scrollSpeed = 24 // pixels per second

    const animateDesktop = (timestamp: number) => {
      if (desktopLastTimeRef.current === null) {
        desktopLastTimeRef.current = timestamp
      }
      const dt = (timestamp - desktopLastTimeRef.current) / 1000
      desktopLastTimeRef.current = timestamp

      if (!isDesktopPausedRef.current && desktopTrackRef.current && desktopHalfHeightRef.current > 0) {
        desktopScrollOffsetRef.current += scrollSpeed * dt
        if (desktopScrollOffsetRef.current >= desktopHalfHeightRef.current) {
          desktopScrollOffsetRef.current -= desktopHalfHeightRef.current
        } else if (desktopScrollOffsetRef.current < 0) {
          desktopScrollOffsetRef.current += desktopHalfHeightRef.current
        }
        desktopTrackRef.current.style.transform = `translate3d(0, ${-desktopScrollOffsetRef.current}px, 0)`
      }

      animId = requestAnimationFrame(animateDesktop)
    }

    animId = requestAnimationFrame(animateDesktop)
    return () => cancelAnimationFrame(animId)
  }, [])

  // Continuous Circular Auto-Scrolling for Mobile Filmstrip (Horizontal)
  useEffect(() => {
    let animId: number
    const scrollSpeed = 32 // pixels per second for mobile filmstrip

    const animateMobile = (timestamp: number) => {
      if (mobileLastTimeRef.current === null) {
        mobileLastTimeRef.current = timestamp
      }
      const dt = (timestamp - mobileLastTimeRef.current) / 1000
      mobileLastTimeRef.current = timestamp

      if (!isMobilePausedRef.current && mobileTrackRef.current && mobileHalfWidthRef.current > 0) {
        mobileScrollOffsetRef.current += scrollSpeed * dt
        if (mobileScrollOffsetRef.current >= mobileHalfWidthRef.current) {
          mobileScrollOffsetRef.current -= mobileHalfWidthRef.current
        } else if (mobileScrollOffsetRef.current < 0) {
          mobileScrollOffsetRef.current += mobileHalfWidthRef.current
        }
        mobileTrackRef.current.style.transform = `translate3d(${-mobileScrollOffsetRef.current}px, 0, 0)`
      }

      animId = requestAnimationFrame(animateMobile)
    }

    animId = requestAnimationFrame(animateMobile)
    return () => cancelAnimationFrame(animId)
  }, [])

  // Desktop Wheel handler with High-Intensity Passthrough
  useEffect(() => {
    const container = desktopContainerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      const intensity = Math.abs(e.deltaY)

      // When mouse is scrolled at high intensity (> 60px delta), propagate action to webpage
      // so user can freely navigate the page instead of getting trapped!
      if (intensity > 60) {
        isDesktopPausedRef.current = false
        return
      }

      // Moderate / gentle scroll: contained smoothly within gallery
      e.preventDefault()
      isDesktopPausedRef.current = true
      desktopScrollOffsetRef.current += e.deltaY * 0.75

      const half = desktopHalfHeightRef.current
      if (half > 0) {
        if (desktopScrollOffsetRef.current >= half) {
          desktopScrollOffsetRef.current -= half
        } else if (desktopScrollOffsetRef.current < 0) {
          desktopScrollOffsetRef.current += half
        }
        if (desktopTrackRef.current) {
          desktopTrackRef.current.style.transform = `translate3d(0, ${-desktopScrollOffsetRef.current}px, 0)`
        }
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [])

  // Desktop Hover handlers
  const handleDesktopMouseEnter = () => {
    if (desktopResumeTimerRef.current) clearTimeout(desktopResumeTimerRef.current)
    isDesktopPausedRef.current = true
  }

  const handleDesktopMouseLeave = () => {
    isDesktopPausedRef.current = false
  }

  // Mobile Touch handlers with Intensity-Based Momentum Scrolling
  const handleMobileTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    isMobileTouchActiveRef.current = true
    isMobilePausedRef.current = true
    mobileVelocityRef.current = 0
    if (mobileMomentumAnimIdRef.current) {
      cancelAnimationFrame(mobileMomentumAnimIdRef.current)
      mobileMomentumAnimIdRef.current = null
    }
    if (mobileResumeTimerRef.current) clearTimeout(mobileResumeTimerRef.current)
    const clientX = e.touches[0].clientX
    mobileTouchStartXRef.current = clientX
    mobileLastTouchTimeRef.current = performance.now()
  }

  const handleMobileTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobileTouchActiveRef.current) return
    const currentX = e.touches[0].clientX
    const now = performance.now()
    const deltaX = mobileTouchStartXRef.current - currentX
    const dt = Math.max(now - mobileLastTouchTimeRef.current, 1)

    // Calculate instantaneous velocity scaled to frame time (16.6ms)
    mobileVelocityRef.current = (deltaX / dt) * 16.67
    mobileTouchStartXRef.current = currentX
    mobileLastTouchTimeRef.current = now

    // Direct responsive scroll tracking
    mobileScrollOffsetRef.current += deltaX * 1.15
    const half = mobileHalfWidthRef.current
    if (half > 0) {
      if (mobileScrollOffsetRef.current >= half) {
        mobileScrollOffsetRef.current -= half
      } else if (mobileScrollOffsetRef.current < 0) {
        mobileScrollOffsetRef.current += half
      }
      if (mobileTrackRef.current) {
        mobileTrackRef.current.style.transform = `translate3d(${-mobileScrollOffsetRef.current}px, 0, 0)`
      }
    }
  }

  const handleMobileTouchEnd = () => {
    isMobileTouchActiveRef.current = false

    // Smooth inertia glide loop based on the intensity of the swipe
    const runMomentumGlide = () => {
      // Exponential friction decay (0.94 preserves natural glide while settling smoothly)
      mobileVelocityRef.current *= 0.94

      if (Math.abs(mobileVelocityRef.current) > 0.15) {
        mobileScrollOffsetRef.current += mobileVelocityRef.current
        const half = mobileHalfWidthRef.current
        if (half > 0) {
          if (mobileScrollOffsetRef.current >= half) {
            mobileScrollOffsetRef.current -= half
          } else if (mobileScrollOffsetRef.current < 0) {
            mobileScrollOffsetRef.current += half
          }
          if (mobileTrackRef.current) {
            mobileTrackRef.current.style.transform = `translate3d(${-mobileScrollOffsetRef.current}px, 0, 0)`
          }
        }
        mobileMomentumAnimIdRef.current = requestAnimationFrame(runMomentumGlide)
      } else {
        mobileMomentumAnimIdRef.current = null
        // Settle and resume gentle auto-scroll after user interaction
        mobileResumeTimerRef.current = setTimeout(() => {
          isMobilePausedRef.current = false
        }, 1200)
      }
    }

    // If swipe was fast/intense, coast with momentum
    if (Math.abs(mobileVelocityRef.current) > 0.6) {
      mobileMomentumAnimIdRef.current = requestAnimationFrame(runMomentumGlide)
    } else {
      mobileResumeTimerRef.current = setTimeout(() => {
        isMobilePausedRef.current = false
      }, 1200)
    }
  }

  // 5 Desktop Columns × 3 Rows = Exactly 15 Reels
  const desktopColumns = useMemo(() => {
    const cols: ReelDisplayData[][] = [[], [], [], [], []]
    allReels.forEach((reel, idx) => {
      cols[idx % 5].push(reel)
    })
    return cols
  }, [allReels])

  // Column vertical starting offset classes for cascading visual balance
  const columnOffsets = [
    'translate-y-0',
    '-translate-y-8 lg:-translate-y-10',
    'translate-y-6 lg:translate-y-8',
    '-translate-y-6 lg:-translate-y-7',
    'translate-y-4 lg:translate-y-5',
  ]

  // Render a Single Reel Card (Straight 9:16 card, real Instagram cover, real caption, play button)
  const renderCard = (reel: ReelDisplayData, keySuffix: string, isMobileCard = false) => {
    return (
      <div
        key={`${reel.id}-${keySuffix}`}
        onClick={() => handleOpenReel(reel)}
        className={`group relative aspect-[9/16] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 border border-white/40 dark:border-white/10 bg-neutral-900 select-none will-change-transform shrink-0 ${
          isMobileCard ? 'w-[205px] sm:w-[230px]' : 'w-full'
        }`}
      >
        {/* Real Instagram Cover Image with Skeleton Loader */}
        <SkeletonImage
          src={reel.coverImage}
          alt={reel.caption.substring(0, 40)}
          loading="lazy"
          containerClassName="w-full h-full"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          onError={(e) => {
            ;(e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/death_by_chocolate.png'
          }}
        />

        {/* Deep Bottom Gradient for Caption Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 pointer-events-none" />

        {/* Brand Accent Border Glow on Hover */}
        <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border-2 border-transparent group-hover:border-[#015de4]/80 transition-colors pointer-events-none" />

        {/* Centered Minimalist Frosted Play Indicator
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none -translate-y-4">
          <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/85 dark:bg-black/75 backdrop-blur-md shadow-xl flex items-center justify-center text-[#015de4] dark:text-blue-400 group-hover:bg-[#015de4] group-hover:text-white group-hover:scale-115 transition-all duration-300">
            <Play size={20} className="fill-current translate-x-0.5" />
          </div>
        </div>*/}

        {/* Bottom Instagram Reel Caption & Author Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-3 sm:p-3.5 z-10 flex flex-col gap-1 pointer-events-none">
          <span className="text-[10px] font-bold text-[#FFD76A] tracking-wider uppercase drop-shadow-sm">
            {reel.author || '@happybeginning_'}
          </span>
          <p className="text-[11px] sm:text-xs text-white/95 font-medium leading-snug line-clamp-2 drop-shadow-md">
            {reel.caption}
          </p>
        </div>
      </div>
    )
  }

  // Render Full 5-Column Grid for Desktop (Set A / Set B)
  const renderDesktopColumnGrid = (setKey: string) => {
    return (
      <div className="grid grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 w-full">
        {desktopColumns.map((colReels, colIdx) => (
          <div
            key={`col-${colIdx}-${setKey}`}
            className={`flex flex-col gap-4 sm:gap-6 ${columnOffsets[colIdx]}`}
          >
            {colReels.map((reel) => renderCard(reel, setKey))}
          </div>
        ))}
      </div>
    )
  }

  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF9] via-[#FFF8ED] to-[#FFFDF9] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#070d1e] overflow-hidden border-t border-blue-100/60 dark:border-neutral-800">
      {/* Ambient Brand Palette Glow Highlights */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[550px] rounded-full pointer-events-none select-none blur-3xl opacity-20 dark:opacity-10"
        style={{
          background: 'radial-gradient(circle, #015DE4 0%, #FFB6C8 40%, #FFD76A 75%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ================================================================= */}
        {/* Section Header: Follow Button in Straight Line with Title        */}
        {/* ================================================================= */}
        <div className="flex flex-col gap-3 mb-8 sm:mb-12">
          {/* Instagram Handle Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-blue-100 dark:border-blue-900/60 shadow-xs w-fit">
            <Instagram size={15} className="text-[#015de4]" />
            <a
              href="https://www.instagram.com/happybeginning_/"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-[#015de4] dark:text-blue-400 hover:underline"
            >
              @happybeginning_
            </a>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          {/* Straight Horizontal Line: Title on Left, Follow Button on Right */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Follow Our Sweet Journey
            </h2>

            {/* Follow Button aligned in the same straight line */}
            <a
              href="https://www.instagram.com/happybeginning_/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#015de4] hover:bg-blue-700 active:scale-98 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/25 transition-all cursor-pointer w-fit shrink-0"
            >
              <Instagram size={16} />
              <span>Follow on Instagram</span>
              <ExternalLink size={14} className="opacity-80" />
            </a>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light leading-relaxed max-w-2xl">
            Watch our handcrafted dessert creations, layered bowl cakes, viral Choco Laban, and guest celebrations.
          </p>
        </div>

        {/* ================================================================= */}
        {/* Glass Container with Floating Background SVG Accent Doodles       */}
        {/* ================================================================= */}
        <div className="relative w-full rounded-3xl overflow-hidden bg-white/30 dark:bg-neutral-900/25 backdrop-blur-md border border-white/70 dark:border-white/15 shadow-[0_12px_40px_0_rgba(1,93,228,0.08)] p-3 sm:p-5">
          {/* Subtle Top Glossy Reflection */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/40 dark:from-white/5 to-transparent pointer-events-none z-10" />

          {/* Layer 2: Floating Animated Brand Doodles Directly in the Gaps Between Reel Columns (z-20) */}
          <div className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
            {/* Gap 1 (between Col 1 & 2 at 20%): Floating Sparkling Star near Top */}
            <motion.div
              animate={{
                y: [0, -18, 12, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.25, 0.95, 1],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[18%] left-[20%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/doodle-sparkle.svg"
                alt=""
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Gap 1 (between Col 1 & 2 at 20%): Floating Pink Heart near Lower Middle */}
            <motion.div
              animate={{
                y: [0, 20, -15, 0],
                rotate: [-10, 15, -10],
                scale: [1, 1.15, 1],
              }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[65%] left-[20%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/doodle-heart-pink.svg"
                alt=""
                className="w-11 h-11 sm:w-13 sm:h-13 object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Gap 2 (between Col 2 & 3 at 40%): Floating Blue Heart near Center */}
            <motion.div
              animate={{
                y: [0, -22, 18, 0],
                rotate: [0, 16, -14, 0],
                scale: [1, 1.2, 0.95, 1],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[38%] left-[40%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/doodle-heart-blue.svg"
                alt=""
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Gap 2 (between Col 2 & 3 at 40%): Sprinkles near Bottom */}
            <motion.div
              animate={{
                x: [0, 15, -15, 0],
                y: [0, -15, 20, 0],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[78%] left-[40%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/doodle-sprinkles.svg"
                alt=""
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Gap 3 (between Col 3 & 4 at 60%): Cupcake Line Art near Upper Middle */}
            <motion.div
              animate={{
                y: [0, 16, -20, 0],
                rotate: [0, 8, -8, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[26%] left-[60%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/cupcake-line-art.svg"
                alt=""
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Gap 3 (between Col 3 & 4 at 60%): Golden Sparkle near Lower Center */}
            <motion.div
              animate={{
                y: [0, -25, 15, 0],
                rotate: [0, -180, -360],
                scale: [1, 1.3, 1],
              }}
              transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[68%] left-[60%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/doodle-sparkle.svg"
                alt=""
                className="w-11 h-11 sm:w-13 sm:h-13 object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Gap 4 (between Col 4 & 5 at 80%): Pink Heart near Middle */}
            <motion.div
              animate={{
                y: [0, 22, -16, 0],
                rotate: [-8, 12, -8],
                scale: [1, 1.2, 0.95, 1],
              }}
              transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[45%] left-[80%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/doodle-heart-pink.svg"
                alt=""
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                loading="eager"
              />
            </motion.div>

            {/* Gap 4 (between Col 4 & 5 at 80%): Sprinkles near Top */}
            <motion.div
              animate={{
                x: [0, -14, 18, 0],
                y: [0, 20, -15, 0],
              }}
              transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[15%] left-[80%] -translate-x-1/2 drop-shadow-md"
            >
              <img
                src="/assets/hb/doodle-sprinkles.svg"
                alt=""
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                loading="eager"
              />
            </motion.div>
          </div>

          {/* =============================================================== */}
          {/* DESKTOP / TABLET VIEW: 5-Col × 3-Row Straight Collage Grid       */}
          {/* =============================================================== */}
          <div
            ref={desktopContainerRef}
            onMouseEnter={handleDesktopMouseEnter}
            onMouseLeave={handleDesktopMouseLeave}
            className="hidden sm:block relative w-full h-[640px] sm:h-[700px] lg:h-[740px] overflow-hidden rounded-2xl z-10"
          >
            {/* Top & Bottom Gradient Edge Masking */}
            <div className="absolute top-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-b from-[#FFFDF9] dark:from-[#070d1e] to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-t from-[#FFFDF9] dark:from-[#070d1e] to-transparent z-20 pointer-events-none" />

            {/* Continuous Vertical Scrolling Track */}
            <div
              ref={desktopTrackRef}
              className="flex flex-col gap-4 sm:gap-6 will-change-transform"
            >
              {/* Set A: Initial 15 Reels */}
              {renderDesktopColumnGrid('desktop-set-a')}

              {/* Set B: Seamless Duplicate for Seamless Circular Loop */}
              {renderDesktopColumnGrid('desktop-set-b')}
            </div>
          </div>

          {/* =============================================================== */}
          {/* MOBILE VIEW: Smooth Continuous Horizontal Film Strip             */}
          {/* (Diffusion colors at left/right completely removed)               */}
          {/* =============================================================== */}
          <div
            ref={mobileContainerRef}
            onTouchStart={handleMobileTouchStart}
            onTouchMove={handleMobileTouchMove}
            onTouchEnd={handleMobileTouchEnd}
            className="block sm:hidden relative w-full h-[390px] overflow-hidden rounded-2xl z-10"
          >
            {/* Continuous Horizontal Scrolling Filmstrip Track (Clean, no left/right diffusion masks) */}
            <div
              ref={mobileTrackRef}
              className="flex flex-row items-center gap-4 h-full will-change-transform py-2 px-1"
            >
              {/* Set A: Initial 15 Reels */}
              {allReels.map((reel) => renderCard(reel, 'mobile-set-a', true))}

              {/* Set B: Seamless Duplicate for Endless Loop */}
              {allReels.map((reel) => renderCard(reel, 'mobile-set-b', true))}
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* Centered Single-Panel Instagram Reel Player Modal                   */}
      {/* =================================================================== */}
      <InstagramModal
        reel={activeReel}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNext={handleNextReel}
        onPrev={handlePrevReel}
      />
    </section>
  )
}
