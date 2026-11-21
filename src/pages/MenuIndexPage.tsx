import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShoppingBag, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { MENU_CATEGORIES, ALL_MENU_ITEMS, SHOP_INFO } from '../data/happyBeginningData'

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
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Mogappair East Menu"
        title="Our Complete Menu"
        subtitle="From layered bowl cakes to loaded waffles and creamy laban bowls, here is everything Happy Beginning serves in Mogappair East."
        breadcrumbs={[{ label: 'Menu' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Intro Factual Box from PDF */}
        <div className="p-6 sm:p-8 rounded-3xl bg-blue-50/70 dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-bold text-xl text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Handcrafted in Mogappair East, Chennai
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              Prices shown are in-store prices in rupees; prices on Zomato and District may differ. Each item is prepared with fresh ingredients. Allergen note: our desserts may contain wheat, milk, soy and nuts such as pistachio and hazelnut, and some items may contain egg. Please ask before ordering if you have an allergy.
            </p>
            <div className="text-xs font-semibold text-[#015de4] dark:text-[#3b82f6] pt-1">
              {SHOP_INFO.parcelSafeTip}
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

        {/* 5 Distinct Category Exploration Cards */}
        <div className="space-y-8 mb-16">
          {MENU_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className="group rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8"
            >
              <div className="w-full md:w-72 h-48 sm:h-56 rounded-2xl overflow-hidden bg-slate-50 dark:bg-neutral-800 shrink-0">
                <img
                  src={cat.coverImage}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                  }}
                />
              </div>

              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] bg-blue-50 dark:bg-blue-950 px-3 py-1 rounded-full">
                    {cat.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Starting from {cat.startingPrice}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {cat.title}
                </h2>

                <p className="text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                  {cat.description}
                </p>

                <div className="pt-2">
                  <Link
                    to={`/menu/${cat.slug}/`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all"
                  >
                    <span>View All {cat.title}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
