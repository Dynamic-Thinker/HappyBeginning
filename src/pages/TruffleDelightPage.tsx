import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, Info } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import OrderCtaSection from '../components/menu/OrderCtaSection'
import PageAtmosphere from '../components/PageAtmosphere'
import ProductGridWithMobileModal from '../components/menu/ProductGridWithMobileModal'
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
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="product" />

      <div className="relative z-10">
        <PageHeader
          badge="Artisan Dessert Cups"
          title="Truffle Delight Brownie Cups"
          subtitle="Rich, chocolatey brownie dessert cups made to be eaten with a spoon. Layered with Belgian ganache, Lotus Biscoff, and Nutella."
          breadcrumbs={[
            { label: 'Menu', href: '/menu/' },
            { label: 'Truffle Delight Cups' },
          ]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          {/* Quick Compact Note Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs text-[#604E4B] dark:text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#1E100D] dark:text-white">8 Brownie Cups</span>
              <span>•</span>
              <span>Rich Ganache from ₹159</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] font-semibold">
              <Info size={13} />
              <span>Add scoop of ice cream for +₹49</span>
            </div>
          </div>

          {/* 8 Items Grid with Mobile Compact Cards + Click-to-Expand Modal */}
          <ProductGridWithMobileModal
            items={TRUFFLE_DELIGHT_ITEMS}
            portionLabel="Brownie Dessert Cup"
            badgeLabel="In-Store & Takeaway"
            fallbackImage="/assets/menu/bowl-cakes/signature_bowl_cake.png"
          />

          <OrderCtaSection
            title="Ready to Order Your Brownie Cups?"
            subtitle="Enjoy fresh desserts at our Mogappair East counter, or order online directly through Zomato and District."
          />
        </div>
      </div>
    </div>
  )
}
