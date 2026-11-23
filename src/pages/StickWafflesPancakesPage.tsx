import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import ProductGridWithMobileModal from '../components/menu/ProductGridWithMobileModal'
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
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="product" />

      <div className="relative z-10">
        <PageHeader
          badge="Street-Style & Shareable"
          title="Stick Waffles & Mini Pancakes"
          subtitle="Easy to share and easy to carry sweet treats. Single-serve waffles on sticks and fluffy bite-sized Dutch mini pancakes."
          breadcrumbs={[
            { label: 'Menu', href: '/menu/' },
            { label: 'Stick Waffles & Pancakes' },
          ]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          {/* Section 1: Stick Waffles */}
          <div className="mb-16">
            <div className="mb-6">
              <h2
                className="text-2xl sm:text-3xl font-black text-[#1E100D] dark:text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Stick Waffles Collection
              </h2>
              <p className="text-sm text-[#604E4B] dark:text-slate-400">
                Freshly prepared on skewers with decadent chocolate drizzles.
              </p>
            </div>

            <ProductGridWithMobileModal
              items={STICK_WAFFLE_ITEMS}
              portionLabel="On Skewer"
              badgeLabel="In-Store & Takeaway"
              fallbackImage="/assets/menu/pastry/stick_waffle.png"
            />
          </div>

          {/* Section 2: Mini Pancakes */}
          <div>
            <div className="mb-6">
              <h2
                className="text-2xl sm:text-3xl font-black text-[#1E100D] dark:text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Mini Pancakes (8 Pcs / 12 Pcs)
              </h2>
              <p className="text-sm text-[#604E4B] dark:text-slate-400">
                Golden bite-sized Dutch poffertjes served warm in takeaway boxes.
              </p>
            </div>

            <ProductGridWithMobileModal
              items={MINI_PANCAKE_ITEMS}
              portionLabel="Bite-Sized Poffertjes"
              badgeLabel="In-Store & Takeaway"
              fallbackImage="/assets/menu/pastry/mini_pancakes.png"
            />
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
              Online Delivery &amp; Takeaway
            </span>
            <h3
              className="text-2xl sm:text-3xl font-black text-[#1E100D] dark:text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Ready to Order Stick Waffles &amp; Pancakes?
            </h3>
            <p className="text-sm text-[#3E2F2C] dark:text-slate-300 max-w-lg mx-auto font-light">
              Enjoy warm stick waffles and fluffy mini pancakes at our shop in Mogappair East, or order through Zomato and District.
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
