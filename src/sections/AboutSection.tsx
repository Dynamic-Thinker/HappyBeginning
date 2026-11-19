import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles } from 'lucide-react'

function AnimatedCounter({ target, suffix = '', duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(1)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 'some', margin: '0px 0px 120px 0px' })

  useEffect(() => {
    if (!isInView) return

    let startTimestamp: number | null = null
    const startValue = 1
    let animationFrameId: number

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(startValue + (target - startValue) * easedProgress)
      setCount(current)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    animationFrameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrameId)
  }, [isInView, target, duration])

  return (
    <div
      ref={ref}
      className="text-3xl sm:text-4xl font-extrabold text-[#015de4] dark:text-[#3b82f6] tabular-nums inline-block min-h-[2.5rem] sm:min-h-[3rem] leading-none"
      style={{ fontFamily: 'Playfair Display, serif', fontVariantNumeric: 'tabular-nums' }}
    >
      {count.toLocaleString()}
      {suffix}
    </div>
  )
}

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function AboutSection() {
  const lines = [
    'Happy Beginning was born from a simple belief —',
    'that the finest moments in life are sweetened with love.',
    '',
    'We blend age-old recipes with modern flair to craft desserts',
    'that feel like coming home.',
    '',
    'Every bite is a beginning — of joy, of warmth, of something beautiful.',
  ]

  return (
    <section id="about" className="py-24 relative" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Brand Story Copy */}
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
              <Sparkles size={14} />
              <span>Our Heritage</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-black mt-2 mb-8 text-[#015de4] dark:text-[#3b82f6]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Sweet Beginnings,<br />Lasting Memories
            </motion.h2>
            
            <div className="space-y-1">
              {lines.map((line, i) =>
                line === '' ? (
                  <div key={i} className="h-4" />
                ) : (
                  <motion.p
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={textVariants}
                    className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 font-light"
                  >
                    {line}
                  </motion.p>
                )
              )}
            </div>

            {/* Smooth Animated Counters - Fixed 3-Column Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px 100px 0px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-12 grid grid-cols-3 gap-3 sm:gap-6 pt-8 border-t border-blue-100 dark:border-blue-900/40 w-full"
            >
              <div className="text-left overflow-hidden">
                <AnimatedCounter target={5000} suffix="+" duration={2200} />
                <div className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mt-1 truncate">
                  Happy Guests
                </div>
              </div>
              <div className="text-left overflow-hidden">
                <AnimatedCounter target={2024} duration={1800} />
                <div className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mt-1 truncate">
                  Founded
                </div>
              </div>
              <div className="text-left overflow-hidden">
                <AnimatedCounter target={50} suffix="+" duration={1600} />
                <div className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mt-1 truncate">
                  Artisan Recipes
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Kitchen Photo with Clean White / Blue Styling */}
          <div className="order-1 md:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-3xl bg-[#015de4] translate-x-3 translate-y-3 shadow-xl opacity-20 dark:opacity-40" />
              <img
                src="/images/about.jpg"
                alt="Happy Beginning artisan kitchen"
                className="relative w-full max-w-md rounded-3xl object-cover shadow-2xl border-4 border-white dark:border-gray-800"
                style={{ aspectRatio: '4/5' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
