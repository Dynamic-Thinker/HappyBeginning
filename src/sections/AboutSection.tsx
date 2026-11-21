import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles, Heart, Award, ShieldCheck, Smile } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'

function AnimatedCounter({ target, suffix = '', duration = 1800 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(1)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 'some', margin: '0px 0px 80px 0px' })

  useEffect(() => {
    if (!isInView) return

    let startTimestamp: number | null = null
    const startValue = 1
    let animationFrameId: number

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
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
      className="text-3xl sm:text-4xl font-extrabold text-[#015de4] dark:text-[#3b82f6] tabular-nums inline-block leading-none"
      style={{ fontFamily: 'Playfair Display, serif', fontVariantNumeric: 'tabular-nums' }}
    >
      {count.toLocaleString()}
      {suffix}
    </div>
  )
}

export default function AboutSection({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="about" className={`${hideHeader ? 'py-6 sm:py-8' : 'py-24'} relative scroll-mt-16`} style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header (Hidden on dedicated About page to avoid double headings) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
              <Sparkles size={14} />
              <span>Our Heritage</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-black text-[#015de4] dark:text-[#3b82f6]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              The Story Behind Happy Beginning
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light">
              Founded by Ambika and Hari Haran with a heartfelt mission for Chennai dessert lovers.
            </p>
          </div>
        )}

        {/* Story Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Narrative (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 dark:text-slate-300 font-light leading-relaxed text-base sm:text-lg">
            <p className="text-xl sm:text-2xl font-serif text-slate-900 dark:text-white leading-relaxed font-normal">
              Happy Beginning is a Chennai dessert brand founded by{' '}
              <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Ambika</span> and{' '}
              <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Hari Haran</span>.
            </p>

            <p>
              We started with a simple vision: to make premium-quality desserts genuinely affordable for everyone, from little ones to adults. We believe everyone deserves desserts made with quality ingredients, care, and attention to hygiene.
            </p>

            <p>
              Our aim is the right balance of quality, taste, freshness, and affordability, without compromising on our standards. Every dessert is prepared with love and dedication, so every bite brings a little happiness.
            </p>

            <p className="font-medium text-slate-900 dark:text-white italic">
              Our shop is in Mogappair East, and our tagline says it best:{' '}
              <span className="text-[#015de4] dark:text-[#3b82f6] not-italic font-bold">
                “{SHOP_INFO.tagline}”
              </span>
            </p>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800">
                <Heart className="w-6 h-6 text-[#015de4] mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Made With Care</h4>
                <p className="text-xs text-slate-500">Every bowl layered with love and precision.</p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800">
                <ShieldCheck className="w-6 h-6 text-[#015de4] mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Strict Hygiene</h4>
                <p className="text-xs text-slate-500">Top-grade ingredients in clean kitchen environments.</p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800">
                <Smile className="w-6 h-6 text-[#015de4] mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Real Affordability</h4>
                <p className="text-xs text-slate-500">Gourmet dessert experience starting from ₹49.</p>
              </div>
            </div>
          </div>

          {/* Right Visual Photo Showcase (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-blue-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3">
              <img
                src="/assets/menu/bowl-cakes/signature_bowl_cake.png"
                alt="Happy Beginning Signature Bowl Cake Craft"
                className="w-full h-80 sm:h-96 object-cover rounded-2xl"
              />

              <div className="mt-4 p-4 text-center">
                <div className="text-xs uppercase font-bold tracking-widest text-[#015de4] dark:text-[#3b82f6]">
                  Mogappair East, Chennai
                </div>
                <div className="font-bold text-lg text-slate-900 dark:text-white mt-1">
                  Block 10, Pari Salai (Opp. A2B)
                </div>
                <p className="text-xs text-slate-500 mt-1">Open 2:00 PM to 11:00 PM Every Day</p>
              </div>
            </div>
          </div>

        </div>

        {/* Animated Metrics Bar */}
        <div className="rounded-3xl bg-blue-50/80 dark:bg-neutral-900/80 border border-blue-100 dark:border-neutral-800 p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-blue-200/60 dark:divide-neutral-800">
            <div className="p-2">
              <AnimatedCounter target={30} suffix="+" />
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-2">
                Handcrafted Sweet Creations
              </div>
            </div>

            <div className="p-2">
              <AnimatedCounter target={500} suffix=" ml" />
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-2">
                Generous Layered Bowl Portion
              </div>
            </div>

            <div className="p-2">
              <AnimatedCounter target={100} suffix="%" />
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-2">
                Fresh Daily Preparation
              </div>
            </div>

            <div className="p-2">
              <AnimatedCounter target={10000} suffix="+" />
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-2">
                Smiles &amp; Sweet Beginnings
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
