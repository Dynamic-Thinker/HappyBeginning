import { useEffect, useRef, useState } from 'react'
import { MotionValue } from 'framer-motion'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { getLenis } from '../hooks/useLenis'

interface HeroSectionProps {
  scrollY: MotionValue<number>
}

const TOTAL_FRAMES = 118

export default function HeroSection({ scrollY }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const [loaded, setLoaded] = useState(false)
  const currentFrameRef = useRef(0)
  const hasTriggeredMenuSlideRef = useRef(false)

  // 1. Preload the 118 PNG frames
  useEffect(() => {
    let count = 0
    const imgs: HTMLImageElement[] = []

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      const padIndex = String(i).padStart(3, '0')
      img.src = `/frames/ezgif-frame-${padIndex}.png`
      img.onload = () => {
        count++
        if (count >= 10) {
          // Render as soon as the first few frames are ready
          setLoaded(true)
        }
      }
      imgs.push(img)
    }
    imagesRef.current = imgs
  }, [])

  // 2. Draw frame onto canvas
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imagesRef.current[index]
    if (!img || !img.complete) return

    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth || 1920
    const ih = img.naturalHeight || 1080

    // Cover calculation
    const hRatio = cw / iw
    const vRatio = ch / ih
    const ratio = Math.max(hRatio, vRatio)
    const nw = iw * ratio
    const nh = ih * ratio
    const cx = (cw - nw) / 2
    const cy = (ch - nh) / 2

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, cx, cy, nw, nh)
  }

  // Handle canvas sizing for Retina / High DPI
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      drawFrame(currentFrameRef.current)
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [loaded])

  // Subscribe to scrollY to scrub through all 118 frames smoothly
  useEffect(() => {
    const unsubscribe = scrollY.on('change', (val) => {
      const container = containerRef.current
      if (!container) return
      const scrollHeight = container.offsetHeight - window.innerHeight
      if (scrollHeight <= 0) return

      const progress = Math.max(0, Math.min(1, val / scrollHeight))
      const targetFrame = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES))

      if (targetFrame !== currentFrameRef.current) {
        currentFrameRef.current = targetFrame
        requestAnimationFrame(() => drawFrame(targetFrame))
      }

      // Reset menu slide trigger flag if user scrolled back up
      if (progress < 0.85) {
        hasTriggeredMenuSlideRef.current = false
      }
    })

    return unsubscribe
  }, [scrollY, loaded])

  // Wheel listener: when user scrolls in home page and animation gets over, use slide effect to scroll to menu
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      if (hasTriggeredMenuSlideRef.current) return
      const scrollHeight = container.offsetHeight - window.innerHeight
      const currentScroll = window.scrollY

      // If at or past 90% of animation and scrolling down: trigger slide to menu
      if (e.deltaY > 0 && currentScroll >= scrollHeight * 0.9) {
        hasTriggeredMenuSlideRef.current = true
        const lenis = getLenis()
        if (lenis) {
          lenis.scrollTo('#menu', { duration: 1.2 })
        } else {
          document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [])

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      {/* Sticky full-screen viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Canvas background for smooth 118-frame scroll animation */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: '100%', height: '100%' }}
        />

        {/* Fallback image if canvas loading */}
        {!loaded && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(/frames/ezgif-frame-001.png)' }}
          />
        )}

        {/* Hero content overlay - Clean, Light Feel Laban Aesthetic with ZERO dark/black shades */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pointer-events-none">
          <div className="max-w-xl pointer-events-auto">
            {/* Title - Feel Laban Royal Cobalt Blue */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-5 text-[#015de4]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              HAPPY<br />BEGINNING
            </motion.h1>

            {/* Tagline - Clean Slate Grey */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-2xl text-slate-700 font-light mb-8 max-w-md tracking-wide leading-relaxed"
            >
              Where Every Bite Tells a Story of Sweet Indulgence
            </motion.p>

            {/* Action Buttons - Pure Cobalt & Crisp White, NO black */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={() => {
                  const lenis = getLenis()
                  if (lenis) {
                    lenis.scrollTo('#menu', { duration: 1.2 })
                  } else {
                    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="bg-[#015de4] hover:bg-[#013ec4] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:scale-105 active:scale-95 cursor-pointer text-center"
              >
                Explore Menu
              </button>
              <button
                onClick={() => {
                  const lenis = getLenis()
                  if (lenis) {
                    lenis.scrollTo('#about', { duration: 1.2 })
                  } else {
                    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="bg-white/90 hover:bg-[#015de4] text-[#015de4] hover:text-white border-2 border-[#015de4] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer text-center"
              >
                Our Story
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() => {
            const lenis = getLenis()
            if (lenis) {
              lenis.scrollTo('#menu', { duration: 1.2 })
            } else {
              document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
            }
          }}
        >
          <span className="text-[11px] tracking-widest uppercase font-bold text-[#015de4] dark:text-[#3b82f6]">
            Scroll to Craft
          </span>
          <ChevronDown size={18} className="text-[#015de4] dark:text-[#3b82f6]" />
        </motion.div>
      </div>
    </div>
  )
}
