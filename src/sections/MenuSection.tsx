import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ShoppingBag, ExternalLink, Info, Check, Filter } from 'lucide-react'
import {
  MENU_CATEGORIES,
  ALL_MENU_ITEMS,
  SHOP_INFO,
  MenuItem,
} from '../data/happyBeginningData'

const CATEGORY_TABS = [
  { id: 'all', label: 'All Delights', slug: '' },
  { id: 'bowl-cakes', label: 'Layered Bowl Cakes', slug: 'bowl-cakes' },
  { id: 'choco-laban', label: 'Choco Laban Bowls', slug: 'choco-laban' },
  { id: 'truffle-delight', label: 'Truffle Brownie Cups', slug: 'truffle-delight-brownie-cups' },
  { id: 'waffles', label: 'Belgian Waffles', slug: 'waffles' },
  { id: 'stick-waffles', label: 'Stick Waffles & Pancakes', slug: 'stick-waffles-mini-pancakes' },
]

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return ALL_MENU_ITEMS
    if (selectedCategory === 'stick-waffles') {
      return ALL_MENU_ITEMS.filter(
        (item) => item.category === 'stick-waffles' || item.category === 'mini-pancakes'
      )
    }
    return ALL_MENU_ITEMS.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="menu" className="py-24 relative scroll-mt-16" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Mogappair East Menu</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#015de4] dark:text-[#3b82f6]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Handcrafted Menu
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            From layered bowl cakes to loaded waffles and creamy laban bowls, here is everything Happy Beginning serves in Mogappair East.
          </p>
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/40 text-xs text-slate-600 dark:text-slate-300">
            <Info size={14} className="text-[#015de4]" />
            <span>{SHOP_INFO.inStorePriceNote}</span>
          </div>
        </div>

        {/* Category Filter Pills (Mobile-Friendly Horizontal Scroll) */}
        <div className="sticky top-18 z-30 pb-4 pt-2 mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 backdrop-blur-md bg-white/70 dark:bg-black/70">
          <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer active:scale-95 ${
                    isActive
                      ? 'bg-[#015de4] text-white shadow-md shadow-blue-500/25 ring-2 ring-[#015de4]'
                      : 'bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-neutral-700'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* 3 Main Category Hero Spotlight Cards (if viewing 'all') */}
        {selectedCategory === 'all' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {MENU_CATEGORIES.slice(0, 3).map((cat) => (
              <div
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="group relative rounded-3xl overflow-hidden p-6 bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-neutral-900 dark:to-neutral-800/80 border border-blue-100 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] bg-white dark:bg-neutral-800 px-3 py-1 rounded-full shadow-2xs">
                      {cat.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">From {cat.startingPrice}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1 group-hover:text-[#015de4] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cat.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-blue-100/60 dark:border-neutral-800 flex items-center justify-between text-xs font-bold text-[#015de4] dark:text-[#3b82f6]">
                  <span>Explore Collection</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Items Grid (Showcase Only - No Add to Cart) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="group relative rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-50 dark:bg-neutral-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                    }}
                  />

                  {/* Badge */}
                  {item.badge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#015de4] text-white shadow-md">
                      {item.badge}
                    </div>
                  )}

                  {/* In-Store Price Badge */}
                  <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-xl bg-slate-900/90 dark:bg-black/90 backdrop-blur-md text-white font-black text-sm shadow-md">
                    {item.priceDisplay}
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                        {item.name}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Ordering Redirection Triggers (NO Add to Cart button!) */}
                  <div className="pt-4 border-t border-slate-100 dark:border-neutral-800 space-y-2">
                    <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                      Order for Delivery:
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={SHOP_INFO.zomatoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-[#E23744] text-xs font-bold transition-all active:scale-95"
                      >
                        <ShoppingBag size={14} />
                        <span>Zomato</span>
                        <ExternalLink size={12} className="opacity-70" />
                      </a>

                      <a
                        href={SHOP_INFO.districtUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-900 dark:text-white text-xs font-bold transition-all active:scale-95"
                      >
                        <Sparkles size={14} className="text-amber-500" />
                        <span>District</span>
                        <ExternalLink size={12} className="opacity-70" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Waffles & Mini Pancakes Detailed Breakdown Section */}
        <div className="mt-20 p-8 sm:p-10 rounded-3xl bg-blue-50/70 dark:bg-neutral-900/80 border border-blue-100 dark:border-neutral-800">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
              Pastry Special
            </span>
            <h3
              className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-1"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              14 Signature Waffle Flavours &amp; Mini Pancakes
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Freshly pressed on order with rich Belgian chocolate, pure Nutella, or Lotus Biscoff spread.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            {/* Box 1: Waffles */}
            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
              <h4 className="font-bold text-base text-[#015de4] dark:text-[#3b82f6] mb-2 flex items-center justify-between">
                <span>Waffle Flavours</span>
                <span className="text-xs text-slate-500">₹89 – ₹169</span>
              </h4>
              <p className="text-xs text-slate-500 mb-3">14 flavours freshly prepared:</p>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                <li>• Belgium Chocolate (₹89, Bestseller)</li>
                <li>• Dark Chocolate / White Chocolate (₹89)</li>
                <li>• Strawberry (₹89) / Blueberry (₹109)</li>
                <li>• Trippy Triple / Double Choco (₹119)</li>
                <li>• Naked Nutella (₹129)</li>
                <li>• Oreo Thunder / KitKat Heaven (₹139)</li>
                <li>• Rainbow Punch (₹149)</li>
                <li>• Lotus Biscoff (₹159)</li>
                <li>• Rich Pistachio / Kinder Surprise (₹169)</li>
              </ul>
              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-neutral-700 text-[11px] font-semibold text-slate-500">
                Add scoop of Ice Cream for +₹49
              </div>
            </div>

            {/* Box 2: Stick Waffles */}
            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
              <h4 className="font-bold text-base text-[#015de4] dark:text-[#3b82f6] mb-2 flex items-center justify-between">
                <span>Stick Waffles</span>
                <span className="text-xs text-slate-500">From ₹49</span>
              </h4>
              <p className="text-xs text-slate-500 mb-3">Single waffle on a stick — easy to carry:</p>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li>
                  <span className="font-bold text-slate-900 dark:text-white">Classics (₹49):</span> Dark, Belgium, White, Strawberry, Blueberry
                </li>
                <li>
                  <span className="font-bold text-slate-900 dark:text-white">Premium (₹79):</span> Trippy Triple, Double Choco, Nutella, Oreo, KitKat, Rainbow Punch
                </li>
                <li>
                  <span className="font-bold text-slate-900 dark:text-white">Signature HB (₹95):</span> Lotus Biscoff, Rich Pistachio, Kinder Surprise
                </li>
              </ul>
            </div>

            {/* Box 3: Mini Pancakes */}
            <div className="p-5 rounded-2xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
              <h4 className="font-bold text-base text-[#015de4] dark:text-[#3b82f6] mb-2 flex items-center justify-between">
                <span>Mini Pancakes</span>
                <span className="text-xs text-slate-500">8 or 12 Pcs</span>
              </h4>
              <p className="text-xs text-slate-500 mb-3">Bite-sized fluffy Dutch pancakes:</p>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li>
                  <span className="font-bold text-slate-900 dark:text-white">Classics:</span> ₹99 (8 pcs) / ₹139 (12 pcs)
                </li>
                <li>
                  <span className="font-bold text-slate-900 dark:text-white">Premium:</span> ₹129 (8 pcs) / ₹159 (12 pcs)
                </li>
                <li>
                  <span className="font-bold text-slate-900 dark:text-white">Signature HB:</span> ₹149 (8 pcs) / ₹179 (12 pcs)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Allergen & Takeaway Note */}
        <div className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          {SHOP_INFO.allergenNote}
        </div>

      </div>
    </section>
  )
}
