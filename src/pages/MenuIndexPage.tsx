import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShoppingBag } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import { MENU_CATEGORIES, SHOP_INFO } from '../data/happyBeginningData'

export default function MenuIndexPage() {
  useEffect(() => {
    document.title = 'Menu | Bowl Cakes, Waffles, Laban & Dessert Cups | Happy Beginning'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'See the Happy Beginning menu in Mogappair East: bowl cakes, Truffle Delight cups, waffles, Choco Laban, mini pancakes, shakes and mojitos.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="menu-index" />

      <div className="relative z-10">
        <PageHeader
          badge="Mogappair East Menu"
          title="Our Complete Menu"
          subtitle="From layered bowl cakes to loaded waffles and creamy laban bowls, here is everything Happy Beginning serves in Mogappair East."
          breadcrumbs={[{ label: 'Menu' }]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          {/* 5 Distinct Category Exploration Cards */}
          <div className="space-y-8 mb-16">
            {MENU_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl overflow-hidden bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/80 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(1,93,228,0.12)] hover:-translate-y-1 transition-all duration-300 p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8"
              >
                <div className="w-full md:w-72 h-48 sm:h-56 rounded-2xl overflow-hidden bg-slate-50 dark:bg-neutral-800 shrink-0 shadow-inner">
                  <img
                    src={cat.coverImage}
                    alt={cat.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                    }}
                  />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] bg-blue-50 dark:bg-blue-950/80 border border-blue-200/60 dark:border-blue-900/40 px-3 py-1 rounded-full shadow-2xs">
                      {cat.badge}
                    </span>
                    <span className="text-xs font-semibold text-[#604E4B] dark:text-slate-400">
                      Starting from {cat.startingPrice}
                    </span>
                  </div>

                  <h2
                    className="text-2xl sm:text-3xl font-bold text-[#1E100D] dark:text-white"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {cat.title}
                  </h2>

                  <p className="text-sm text-[#3E2F2C] dark:text-slate-300 font-light leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={`/menu/${cat.slug}/`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all"
                    >
                      <span>View All {cat.title}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* In-Store Pricing & Allergen Note (Placed at End of Page) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="mt-12 p-6 rounded-2xl bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md border border-blue-100/60 dark:border-neutral-800 text-xs text-[#3E2F2C] dark:text-slate-300 leading-relaxed space-y-2 shadow-2xs"
          >
            <p>
              <strong className="text-[#1E100D] dark:text-white">In-Store Pricing Note:</strong> Prices shown are in-store prices in rupees; prices on delivery platforms may differ. Each item is prepared fresh.
            </p>
            <p>
              <strong className="text-[#1E100D] dark:text-white">Allergens:</strong> Our desserts may contain wheat, milk, soy, and nuts (pistachio, hazelnut), and some items may contain egg. Please ask our team if you have any allergies.
            </p>
            <p className="text-[#015de4] dark:text-[#3b82f6] font-semibold">
              {SHOP_INFO.parcelSafeTip}
            </p>
          </motion.div>

          {/* End of Menu Online Order Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-16 p-8 sm:p-12 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 text-center space-y-5 shadow-lg"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
              Order Online Delivery
            </span>
            <h3
              className="text-2xl sm:text-3xl font-black text-[#1E100D] dark:text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ready to Place Your Order?
            </h3>
            <p className="text-sm text-[#3E2F2C] dark:text-slate-300 max-w-lg mx-auto font-light">
              Visit our counter in Mogappair East, or order through our online delivery partners on Zomato and District.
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
