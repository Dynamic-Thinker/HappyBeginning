import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import { WAFFLE_ITEMS, SHOP_INFO } from '../data/happyBeginningData'

export default function WafflesPage() {
  useEffect(() => {
    document.title = 'Waffles in Mogappair East | Chocolate Waffles | Happy Beginning'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Chocolate-loaded waffles in Mogappair East, Chennai. Belgian chocolate, Nutella, Biscoff, pistachio and more. Take away or order online.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="product" />

      <div className="relative z-10">
        <PageHeader
          badge="Freshly Baked & Chocolate Loaded"
          title="Waffles in Mogappair East"
          subtitle="Crisp, golden deep-pocket Belgian waffles generously smothered in molten Belgian chocolate, pure Nutella, or Lotus Biscoff."
          breadcrumbs={[
            { label: 'Menu', href: '/menu/' },
            { label: 'Waffles' },
          ]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          {/* Quick Compact Note Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs text-[#604E4B] dark:text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#1E100D] dark:text-white">14 Belgian Flavours</span>
              <span>•</span>
              <span>Freshly Pressed from ₹89</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] font-semibold">
              <Info size={13} />
              <span>Add scoop of ice cream for +₹49</span>
            </div>
          </div>

          {/* 14 Waffle Flavours Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {WAFFLE_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl overflow-hidden bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/80 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(1,93,228,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Photo */}
                <div className="relative h-64 overflow-hidden bg-slate-50 dark:bg-neutral-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/menu/waffles/belgium_chocolate_waffle.png'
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

                {/* Item Info */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className="text-xl font-bold text-[#1E100D] dark:text-white mb-2 leading-tight"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-300 leading-relaxed font-light mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100/80 dark:border-neutral-800 flex items-center justify-between text-xs text-[#604E4B] dark:text-slate-400 font-medium">
                    <span>Crisp Belgian Waffle</span>
                    <span className="text-[#015de4] dark:text-[#3b82f6] font-semibold">Made Fresh Live</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* End of Menu Online Order Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-16 p-8 sm:p-12 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 text-center space-y-5 shadow-lg"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
              Warm &amp; Fresh Belgian Waffles
            </span>
            <h3
              className="text-2xl sm:text-3xl font-black text-[#1E100D] dark:text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ready for Freshly Pressed Waffles?
            </h3>
            <p className="text-sm text-[#3E2F2C] dark:text-slate-300 max-w-lg mx-auto font-light">
              Visit our warm live counter in Mogappair East for sizzling fresh waffles, or have them delivered via Zomato and District.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-[#E23744] hover:bg-[#c92834] text-white text-xs font-bold shadow-md active:scale-95 transition-all"
              >
                <ShoppingBag size={16} />
                <span>Order on Zomato</span>
              </a>
              <a
                href={SHOP_INFO.districtUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 hover:bg-black text-white text-xs font-bold shadow-md border border-white/10 active:scale-95 transition-all"
              >
                <Sparkles size={16} className="text-amber-400" />
                <span>Order on District</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
