import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import ProductGridWithMobileModal from '../components/menu/ProductGridWithMobileModal'
import { CHOCO_LABAN_ITEMS, SHOP_INFO } from '../data/happyBeginningData'

export default function ChocoLabanPage() {
  useEffect(() => {
    document.title = 'Laban Dessert in Chennai | Choco Laban Bowls | Happy Beginning'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Try Choco Laban bowls in Mogappair East, Chennai: cake, cream, chocolate and kunafa layered together. Triple Addiction Laban and Pista Nutella Dream.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="product" />

      <div className="relative z-10">
        <PageHeader
          badge="Viral Kunafa Dessert"
          title="Choco Laban Bowls"
          subtitle="Cake, velvety cream, rich melted chocolate, and roasted crunchy kunafa layered in one lavish bowl."
          breadcrumbs={[
            { label: 'Menu', href: '/menu/' },
            { label: 'Choco Laban' },
          ]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          {/* Quick Compact Note Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs text-[#604E4B] dark:text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#1E100D] dark:text-white">5 Choco Laban Bowls</span>
              <span>•</span>
              <span>Kunafa &amp; Cream from ₹199</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] font-semibold">
              <Info size={13} />
              <span>Add scoop of ice cream for +₹49</span>
            </div>
          </div>

          {/* 5 Choco Laban Bowls Grid with Mobile Compact Cards + Click-to-Expand Modal */}
          <ProductGridWithMobileModal
            items={CHOCO_LABAN_ITEMS}
            portionLabel="Kunafa & Cream Laban"
            badgeLabel="In-Store & Takeaway"
            fallbackImage="/assets/menu/bowl-cakes/signature_bowl_cake.png"
          />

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
              Craving Our Viral Choco Laban?
            </h3>
            <p className="text-sm text-[#3E2F2C] dark:text-slate-300 max-w-lg mx-auto font-light">
              Experience the sensational crunch of roasted kunafa and silky chocolate at our Mogappair East counter, or order right now via Zomato and District.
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
