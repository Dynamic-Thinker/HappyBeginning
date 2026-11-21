import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { TRUFFLE_DELIGHT_ITEMS, SHOP_INFO } from '../data/happyBeginningData'

export default function TruffleDelightPage() {
  useEffect(() => {
    document.title = 'Brownie Dessert Cups in Mogappair | Truffle Delight | Happy Beginning'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Rich Truffle Delight brownie dessert cups in Mogappair East, Chennai. Triple Choco, Nutella, Biscoff and more. Take away or order online.'
      )
    }
  }, [])

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Artisan Dessert Cups"
        title="Truffle Delight Brownie Cups"
        subtitle="Rich, chocolatey brownie dessert cups made to be eaten with a spoon. Layered with Belgian ganache, Lotus Biscoff, and Nutella."
        breadcrumbs={[
          { label: 'Menu', href: '/menu/' },
          { label: 'Truffle Delight Cups' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Story Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-blue-50/70 dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-bold text-xl text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Rich Brownie Ganache in Mogappair East
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              Truffle Delight is our range of rich, chocolatey brownie dessert cups, made to be eaten with a spoon. Our Triple Choco Delight is a layered triple-chocolate cup and one of our bestsellers. Choose from White Delight, Belgium Delight, DBC Delight, Crispy Delight, Nutella Delight, Rich Biscoff Delight and our HB Signature Delight, and add ice cream for ₹49.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#015de4] dark:text-[#3b82f6] pt-1">
              <Info size={14} />
              <span>{SHOP_INFO.inStorePriceNote} • Add scoop of ice cream for +₹49</span>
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

        {/* 8 Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TRUFFLE_DELIGHT_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="group rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden bg-slate-50 dark:bg-neutral-800">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/menu/truffle-delight/triple_choco_delight.png'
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
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">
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
  )
}
