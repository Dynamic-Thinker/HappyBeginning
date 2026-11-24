import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import OrderCtaSection from '../components/menu/OrderCtaSection'
import PageAtmosphere from '../components/PageAtmosphere'
import ProductGridWithMobileModal from '../components/menu/ProductGridWithMobileModal'
import { BOWL_CAKE_ITEMS, SHOP_INFO } from '../data/happyBeginningData'

export default function BowlCakesPage() {
  useEffect(() => {
    document.title = 'Bowl Cakes in Chennai | Happy Beginning, Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Layered bowl cakes in Mogappair East, Chennai: Belgium, Trippy Triple Chocolate, KitKat Burst, Nutella and more. Take away or order online.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="product" />

      <div className="relative z-10">
        <PageHeader
          badge="500 ml Layered Indulgence"
          title="Bowl Cakes in Chennai"
          subtitle="A bowl cake is a layered dessert of soft cake, fresh cream, and toppings served in a generous 500 ml bowl and eaten with a spoon."
          breadcrumbs={[
            { label: 'Menu', href: '/menu/' },
            { label: 'Bowl Cakes' },
          ]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          {/* Quick Compact Filter / Note Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs text-[#604E4B] dark:text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#1E100D] dark:text-white">11 Flavours</span>
              <span>•</span>
              <span>500 ml Bowls from ₹120</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] font-semibold">
              <Info size={13} />
              <span>Add scoop of ice cream for +₹49</span>
            </div>
          </div>

          {/* 11 Bowl Cakes Grid with Mobile Compact Cards + Click-to-Expand Modal */}
          <ProductGridWithMobileModal
            items={BOWL_CAKE_ITEMS}
            portionLabel="500 ml Layered Bowl"
            badgeLabel="In-Store & Takeaway"
            fallbackImage="/assets/menu/bowl-cakes/signature_bowl_cake.png"
          />

          <OrderCtaSection
            title="Ready to Order Your Bowl Cake?"
            subtitle="Enjoy fresh desserts at our Mogappair East counter, or order online directly through Zomato and District."
          />
        </div>
      </div>
    </div>
  )
}
