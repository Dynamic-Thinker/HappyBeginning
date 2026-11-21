import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShoppingBag, MapPin, Clock, MessageCircle, ShieldCheck, Heart, ExternalLink, HelpCircle } from 'lucide-react'
import ZoomStackDeck from '../components/home/ZoomStackDeck'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function HomePage() {
  const [isNormalScrollActive, setIsNormalScrollActive] = useState(false)
  const restOfPageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'Happy Beginning | Bowl Cakes, Waffles & Choco Laban | Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Layered bowl cakes, loaded Belgian waffles, brownie cups and viral Choco Laban in Mogappair East, Chennai. Open 2 PM to 11 PM. Take away or order online.'
      )
    }
  }, [])

  // Listen for scroll back up into the Zoom Stack from the rest of the page
  useEffect(() => {
    const handleWindowScroll = () => {
      if (isNormalScrollActive && window.scrollY <= 15) {
        setIsNormalScrollActive(false)
      }
    }
    window.addEventListener('scroll', handleWindowScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleWindowScroll)
  }, [isNormalScrollActive])

  // Handler to smoothly scroll down past Slide 3
  const handleSlide3ExitDown = () => {
    setIsNormalScrollActive(true)
    if (restOfPageRef.current) {
      restOfPageRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative w-full min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      
      {/* 4-Slide Zoom-Stack Interactive Hero & Showcase Deck */}
      <ZoomStackDeck
        onSlide3ExitDown={handleSlide3ExitDown}
        isNormalScrollActive={isNormalScrollActive}
      />

      {/* Rest of the Page: Smoothly Scrolled from Slide 3 */}
      <div id="rest-of-page" ref={restOfPageRef} className="relative z-20">
        
        {/* 1. Why People Choose Us (Frosted Glass Cards + Warm Contrast) */}
        <section className="py-24 relative bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0c1630] border-t border-blue-100/60 dark:border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
                <Sparkles size={13} className="text-[#F59E0B]" />
                <span>Quality &amp; Care</span>
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black text-[#1E100D] dark:text-white"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Why People Choose Us
              </h2>
              <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 font-light">
                Crafted fresh daily with genuine ingredients and authentic Belgian chocolate
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-white dark:border-neutral-800 shadow-md space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
                  1
                </div>
                <h3 className="font-bold text-base text-[#1E100D] dark:text-white">Playful Flavours</h3>
                <p className="text-xs text-[#4A3E3D] dark:text-slate-300 leading-relaxed font-light">
                  Playful flavour combinations and attractive takeaway presentation that looks as good as it tastes.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-white dark:border-neutral-800 shadow-md space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-pink-50 dark:bg-pink-950 text-[#FF4D6D] flex items-center justify-center font-bold">
                  2
                </div>
                <h3 className="font-bold text-base text-[#1E100D] dark:text-white">Real Affordability</h3>
                <p className="text-xs text-[#4A3E3D] dark:text-slate-300 leading-relaxed font-light">
                  Affordable desserts for students, families, and office groups, with stick waffles from ₹49 and bowl cakes from ₹120.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-white dark:border-neutral-800 shadow-md space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950 text-[#F59E0B] flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="font-bold text-base text-[#1E100D] dark:text-white">Daily Freshness &amp; Hygiene</h3>
                <p className="text-xs text-[#4A3E3D] dark:text-slate-300 leading-relaxed font-light">
                  Freshly made desserts prepared in small batches with quality ingredients and strict hygiene standards.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-white dark:border-neutral-800 shadow-md space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
                  4
                </div>
                <h3 className="font-bold text-base text-[#1E100D] dark:text-white">Parcel-Safe Chocolate</h3>
                <p className="text-xs text-[#4A3E3D] dark:text-slate-300 leading-relaxed font-light">
                  A takeaway tip: ask for Parcel-Safe Chocolate when you take desserts away for the best taste on the go.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* 2. Find Us & Location Summary Banner */}
        <section className="py-20 relative bg-[#FFFDF9] dark:bg-[#070d1e]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border-2 border-white dark:border-neutral-800 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-3 text-center lg:text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
                  Visit Us in Person
                </span>
                <h2 className="text-3xl font-black text-[#1E100D] dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Block 10, Pari Salai, Mogappair East
                </h2>
                <p className="text-sm text-[#4A3E3D] dark:text-slate-300 font-light max-w-xl">
                  Near 7H bus depot, opposite A2B • Open 2:00 PM to 11:00 PM every day. Serving Mogappair, Nolambur, Padi, and Anna Nagar.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to="/locations/mogappair-east/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 active:scale-95 transition-all"
                >
                  <MapPin size={16} />
                  <span>View Map &amp; Directions</span>
                </Link>
                <a
                  href={`tel:${SHOP_INFO.phoneCall}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-neutral-800 text-[#1E100D] dark:text-white font-bold text-xs border border-slate-200 dark:border-neutral-700 shadow-sm active:scale-95 transition-all"
                >
                  <span>Call Store ({SHOP_INFO.phonePrimary})</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Quick FAQ Link Section */}
        <section className="py-16 relative border-t border-slate-200/60 dark:border-neutral-800 bg-[#FFFDF9] dark:bg-[#070d1e]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <HelpCircle className="w-10 h-10 mx-auto text-[#015de4]" />
            <h2 className="text-3xl font-black text-[#1E100D] dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Got Questions About Our Desserts?
            </h2>
            <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 font-light max-w-lg mx-auto">
              Read our direct answers on bowl cake sizing, Choco Laban ingredients, allergen information, and online delivery.
            </p>
            <div className="pt-2">
              <Link
                to="/faq/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] dark:text-[#3b82f6] hover:bg-[#015de4] hover:text-white dark:hover:bg-[#015de4] text-xs font-bold transition-all shadow-sm"
              >
                <span>View All 16 Frequently Asked Questions</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Order Online Redirection Container (Bottom of Home Page) */}
        <section className="py-20 relative bg-gradient-to-b from-[#EBF3FF] via-[#FFFDF9] to-[#FFFDF9] dark:from-[#091126] dark:via-[#070d1e] dark:to-[#070d1e] border-t border-blue-100/60 dark:border-neutral-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100/80 dark:bg-blue-950 text-xs font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6]">
              <ShoppingBag size={14} />
              <span>Doorstep Delivery Across Chennai</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl font-black text-[#1E100D] dark:text-white leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ready to Order Happy Beginning?
            </h2>

            <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 max-w-xl mx-auto font-light leading-relaxed">
              Visit our shop at Pari Salai, Mogappair East for warm takeaway, or order fresh layered bowl cakes and waffles directly to your doorstep via Zomato and District.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#E23744] hover:bg-[#c92834] text-white font-bold text-sm shadow-xl shadow-red-900/20 active:scale-95 transition-all"
              >
                <ShoppingBag size={18} />
                <span>Order on Zomato</span>
              </a>

              <a
                href={SHOP_INFO.districtUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 hover:bg-black text-white font-bold text-sm shadow-xl shadow-black/20 border border-white/10 active:scale-95 transition-all"
              >
                <Sparkles size={18} className="text-amber-400" />
                <span>Order on District</span>
              </a>
            </div>
          </div>
        </section>

      </div>

    </div>
  )
}
