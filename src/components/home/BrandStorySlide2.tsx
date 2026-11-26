import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ArrowRight, MapPin, Award } from 'lucide-react'
import { Decoration } from '../DecorativeElements'

interface BrandStorySlide2Props {
  isActive?: boolean
  contentRef?: React.Ref<HTMLDivElement>
}

export default function BrandStorySlide2({ isActive = true, contentRef }: BrandStorySlide2Props) {
  return (
    <section
      id="story"
      className="relative py-20 sm:py-28 w-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#EBF3FF] via-[#E2EDFF] to-[#FFFDF9] dark:from-[#091126] dark:via-[#0c1630] dark:to-[#070d1e] hb-decor-stage"
    >
      {/* Tasteful Decorative Accents to Reduce Empty Space (Desktop Edge Positioning) */}
      {/* Left Edge Accents */}
      <Decoration
        name="blob-powder-blue"
        className="hb-decor pointer-events-none hidden lg:block opacity-60 dark:opacity-30"
        style={{ left: '-6%', top: '20%', width: '240px' }}
      />
      <Decoration
        name="cupcake-line-art"
        className="hb-decor pointer-events-none hidden lg:block opacity-70 dark:opacity-40"
        style={{ left: '4%', bottom: '16%', width: '135px', transform: 'rotate(10deg)' }}
      />
      <Decoration
        name="doodle-sprinkles"
        className="hb-decor pointer-events-none hidden lg:block opacity-75 dark:opacity-50"
        style={{ left: '8%', top: '14%', width: '70px', transform: 'rotate(-15deg)' }}
      />

      {/* Right Edge Accents */}
      <Decoration
        name="castle-line-art"
        className="hb-decor pointer-events-none hidden lg:block opacity-65 dark:opacity-35"
        style={{ right: '3%', top: '18%', width: '195px', transform: 'rotate(5deg)' }}
      />
      <Decoration
        name="doodle-heart-blue"
        className="hb-decor pointer-events-none hidden lg:block opacity-75 dark:opacity-50"
        style={{ right: '7%', bottom: '18%', width: '60px', transform: 'rotate(-12deg)' }}
      />
      <Decoration
        name="chocolate-chunk"
        className="hb-decor pointer-events-none hidden lg:block opacity-80 dark:opacity-50"
        style={{ right: '5%', bottom: '38%', width: '52px', transform: 'rotate(24deg)' }}
      />
      
      {/* Playful Pink & Butter Yellow Accent Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft pastel ambient glows */}
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-pink-300/20 dark:bg-pink-600/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-amber-300/20 dark:bg-amber-600/10 blur-3xl" />

        {/* Floating Pink Hearts & Butter Yellow Stars */}
        <div className="absolute top-28 left-8 text-[#FF4D6D] animate-bounce" style={{ animationDuration: '3.8s' }}>
          <Heart size={22} className="fill-[#FF4D6D]/40 text-[#FF4D6D]" />
        </div>
        <div className="absolute top-36 right-12 text-[#F59E0B] animate-pulse" style={{ animationDuration: '2.5s' }}>
          <span className="text-2xl font-black">★</span>
        </div>
        <div className="absolute bottom-28 left-12 text-[#F59E0B] animate-bounce" style={{ animationDuration: '4.5s' }}>
          <span className="text-xl font-black">★</span>
        </div>
        <div className="absolute bottom-36 right-8 text-[#FF4D6D] animate-pulse" style={{ animationDuration: '3s' }}>
          <Heart size={18} className="fill-[#FF4D6D]/30 text-[#FF4D6D]" />
        </div>

        {/* Scalloped "Made with Love" Badge */}
        <div className="hidden sm:block absolute top-28 right-16 z-10">
          <div className="w-20 h-20 rounded-full bg-[#015de4] text-white flex flex-col items-center justify-center p-2 shadow-lg shadow-blue-500/25 border-2 border-white/80 rotate-12 hover:rotate-0 transition-transform">
            <span className="text-[10px] font-bold leading-tight uppercase tracking-wider text-center">
              Made<br />with<br />Love
            </span>
            <span className="text-[#FBBF24] text-xs">♥</span>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div
        ref={contentRef}
        className="relative z-10 flex-1 overflow-y-auto scrollbar-none flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full pt-16 pb-8"
      >
        <div className="my-auto space-y-6 text-center py-6">
          
          {/* Badge with Pink & Yellow Accents */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-pink-200/80 dark:border-neutral-700 text-xs font-bold text-[#241411] dark:text-white shadow-sm"
          >
            <Heart size={14} className="fill-[#FF4D6D] text-[#FF4D6D]" />
            <span className="text-[#015de4] dark:text-[#3b82f6]">Welcome to Happy Beginning</span>
            <span className="text-[#F59E0B]">★</span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1E100D] dark:text-white leading-tight tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              A Chennai Dessert Brand Born in{' '}
              <span className="text-[#015de4] dark:text-[#3b82f6] italic relative inline-block">
                Mogappair East
              </span>
            </h2>
          </motion.div>

          {/* Core Founder Story Card (Frosted Glass) with Doodle-Sparkle Accent */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="relative p-6 sm:p-8 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/90 dark:border-neutral-700 shadow-xl shadow-blue-500/5 text-left space-y-4"
          >
            {/* Doodle Sparkle placed gracefully on top-right edge of card */}
            <Decoration
              name="doodle-sparkle"
              className="hb-decor absolute -top-4 -right-3 w-8 sm:w-10 pointer-events-none drop-shadow-sm opacity-85"
            />

            <p className="text-sm sm:text-base text-[#3E2F2C] dark:text-slate-200 font-light leading-relaxed">
              Happy Beginning is a homegrown dessert shop on Pari Salai in Mogappair East, Chennai, founded by{' '}
              <strong className="font-bold text-[#1E100D] dark:text-white underline decoration-[#015de4]/40 decoration-2">
                Ambika and Hari Haran
              </strong>
              . We craft generous 500 ml layered bowl cakes, crisp chocolate-loaded Belgian waffles, brownie dessert cups, bite-sized mini pancakes, and viral Choco Laban bowls live in front of you.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-[#241411] dark:text-slate-200">
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40">
                <MapPin size={16} className="text-[#015de4] shrink-0" />
                <span>Near 7H bus depot, opposite A2B</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/40">
                <Award size={16} className="text-[#F59E0B] shrink-0" />
                <span>Open 2:00 PM to 11:00 PM Daily</span>
              </div>
            </div>
          </motion.div>

          {/* Action Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-bold"
          >
            <Link
              to="/about/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 active:scale-95 transition-all"
            >
              <span>Read Ambika &amp; Hari Haran’s Story</span>
              <ArrowRight size={14} />
            </Link>

            <Link
              to="/locations/mogappair-east/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/90 dark:bg-neutral-800 text-[#241411] dark:text-white border border-slate-200 dark:border-neutral-700 shadow-sm active:scale-95 transition-all"
            >
              <span>View Map &amp; Directions</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>

        </div>
      </div>

    </section>
  )
}
