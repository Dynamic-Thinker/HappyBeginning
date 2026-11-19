import { useEffect, useRef, useState } from 'react'
import { MotionValue } from 'framer-motion'
import { motion } from 'framer-motion'
import { ChevronDown, Sparkles } from 'lucide-react'

interface HeroSectionProps {
  scrollY: MotionValue<number>
}

const TOTAL_FRAMES = 60

export default function HeroSection({ scrollY }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const [loaded, setLoaded] = useState(false)
  const currentFrameRef = useRef(0)

  // 1. Preload all 60 frames into memory
  useEffect(() => {
    let loadedCount = 0
    const imgs: HTMLImageElement[] = []

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      const padIndex = String(i).padStart(3, '0')
      img.src = `/frames/frame_${padIndex}.webp`
      img.onload = () => {
        loadedCount++
        if (loadedCount >= Math.min(15, TOTAL_FRAMES)) {
          // Render as soon as initial batch is ready
          setLoaded(true)
        }
      }
      imgs.push(img)
    }
    imagesRef.current = imgs
  }, [])

  // Draw current frame onto canvas with crisp cover scaling
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imagesRef.current[index]
    if (!img || !img.complete) return

    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth || 1280
    const ih = img.naturalHeight || 720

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

    // Cinematic vignette and color tint matching Feel Laban
    const gradient = ctx.createRadialGradient(cw / 2, ch / 2, ch * 0.2, cw / 2, ch / 2, cw * 0.7)
    gradient.addColorStop(0, 'rgba(10, 15, 30, 0.25)')
    gradient.addColorStop(0.7, 'rgba(10, 15, 30, 0.55)')
    gradient.addColorStop(1, 'rgba(10, 15, 30, 0.85)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, cw, ch)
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

  // Subscribe to scrollY and scrub through the 60 frames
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
    })

    return unsubscribe
  }, [scrollY, loaded])

  return (
    <div ref={containerRef} className="relative h-[220vh]">
      {/* Sticky full-screen viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Canvas background for smooth scroll scrubbing */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: '100%', height: '100%' }}
        />

        {/* Fallback if frames loading */}
        {!loaded && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(/images/hero_start.jpg)' }}
          >
            <div className="absolute inset-0 bg-black/60" />
          </div>
        )}

        {/* Hero content overlay */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-[#015de4]/90 text-white text-xs font-bold tracking-widest uppercase px-5 py-2 rounded-full mb-6 backdrop-blur-md border border-white/20 shadow-xl"
          >
            <Sparkles size={14} className="text-[#00aaff]" />
            <span>EST. 2024 ✦ ARTISANAL DESSERTS</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-8xl md:text-9xl font-extrabold text-white tracking-tight leading-none mb-4 drop-shadow-2xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            HAPPY<br className="sm:hidden" /> BEGINNING
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-2xl text-blue-100 font-light mb-10 max-w-2xl tracking-wide leading-relaxed drop-shadow-md"
          >
            Where Every Bite Tells a Story of Sweet Indulgence
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-[#015de4] hover:bg-[#013ec4] text-white font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
            >
              Explore Menu
            </button>
            <button
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-white/10 hover:bg-white hover:text-[#015de4] text-white border-2 border-white/60 font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-full transition-all duration-300 backdrop-blur-sm cursor-pointer"
            >
              Our Story
            </button>
          </motion.div>
        </div>

        {/* Scroll hint indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/80 flex flex-col items-center gap-2 cursor-pointer z-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() => {
            const container = containerRef.current
            if (container) {
              window.scrollTo({ top: container.offsetHeight, behavior: 'smooth' })
            }
          }}
        >
          <span className="text-[11px] tracking-widest uppercase font-semibold text-white/70">
            Scroll to Animate
          </span>
          <ChevronDown size={20} className="text-[#00aaff]" />
        </motion.div>
      </div>
    </div>
  )
}
