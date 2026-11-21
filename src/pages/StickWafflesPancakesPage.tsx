import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { STICK_WAFFLE_ITEMS, MINI_PANCAKE_ITEMS, SHOP_INFO } from '../data/happyBeginningData'

export default function StickWafflesPancakesPage() {
  useEffect(() => {
    document.title = 'Stick Waffles & Mini Pancakes in Mogappair | Happy Beginning'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Stick waffles from ₹49 and mini pancakes from ₹99 at Happy Beginning, Mogappair East, Chennai. Easy to share and easy to carry.'
      )
    }
  }, [])

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Street-Style &amp; Shareable"
        title="Stick Waffles &amp; Mini Pancakes"
        subtitle="Easy to share and easy to carry sweet treats. Single-serve waffles on sticks and fluffy bite-sized Dutch mini pancakes."
        breadcrumbs={[
          { label: 'Menu', href: '/menu/' },
          { label: 'Stick Waffles & Pancakes' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Story Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-blue-50/70 dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-bold text-xl text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Easy to Share, Easy to Carry
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              Stick waffles and mini pancakes are our easy-to-share treats at Happy Beginning in Mogappair East. Stick waffles start at ₹49 each, and mini pancakes start at ₹99 for 8 pieces. Both come in Classics, Premium and Signature of HB flavours.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#015de4] dark:text-[#3b82f6] pt-1">
              <Info size={14} />
              <span>{SHOP_INFO.inStorePriceNote}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={SHOP_INFO.zomatoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#E23744] text-white text-xs font-bold shadow-md active:scale-95 transition-all"
            >
              <ShoppingBag size={15} />
              <span>Order on Zomato</span>
            </a>
            <a
              href={SHOP_INFO.districtUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 text-white text-xs font-bold shadow-md border border-white/10 active:scale-95 transition-all"
            >
              <Sparkles size={15} className="text-amber-400" />
              <span>Order on District</span>
            </a>
          </div>
        </div>

        {/* Section 1: Stick Waffles */}
        <div className="mb-16">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Stick Waffles Collection
            </h2>
            <p className="text-sm text-slate-500">Freshly prepared on skewers with decadent chocolate drizzles.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {STICK_WAFFLE_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="group rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-60 overflow-hidden bg-slate-50 dark:bg-neutral-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/menu/pastry/stick_waffle.png'
                    }}
                  />

                  {item.badge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#015de4] text-white shadow-md">
                      {item.badge}
                    </div>
                  )}

                  <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-xl bg-slate-900/90 dark:bg-black/90 backdrop-blur-md text-white font-black text-sm shadow-md">
                    {item.priceDisplay}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2">
                    <a
                      href={SHOP_INFO.zomatoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-[#E23744] text-xs font-bold transition-all active:scale-95"
                    >
                      <ShoppingBag size={14} />
                      <span>Zomato</span>
                    </a>
                    <a
                      href={SHOP_INFO.districtUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 text-slate-900 dark:text-white text-xs font-bold transition-all active:scale-95"
                    >
                      <Sparkles size={14} className="text-amber-500" />
                      <span>District</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 2: Mini Pancakes */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Mini Pancakes (8 Pcs / 12 Pcs)
            </h2>
            <p className="text-sm text-slate-500">Golden bite-sized Dutch poffertjes served warm in takeaway boxes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {MINI_PANCAKE_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="group rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-60 overflow-hidden bg-slate-50 dark:bg-neutral-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/menu/pastry/mini_pancakes.png'
                    }}
                  />

                  {item.badge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#015de4] text-white shadow-md">
                      {item.badge}
                    </div>
                  )}

                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-900/90 dark:bg-black/90 backdrop-blur-md text-white font-black text-xs shadow-md">
                    {item.priceDisplay}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2">
                    <a
                      href={SHOP_INFO.zomatoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-[#E23744] text-xs font-bold transition-all active:scale-95"
                    >
                      <ShoppingBag size={14} />
                      <span>Zomato</span>
                    </a>
                    <a
                      href={SHOP_INFO.districtUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 text-slate-900 dark:text-white text-xs font-bold transition-all active:scale-95"
                    >
                      <Sparkles size={14} className="text-amber-500" />
                      <span>District</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
