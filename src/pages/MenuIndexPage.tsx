import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ShoppingBag } from 'lucide-react'
import OrderCtaSection from '../components/menu/OrderCtaSection'
import PageAtmosphere from '../components/PageAtmosphere'
import MenuFullPageContainer from '../components/menu/MenuFullPageContainer'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function MenuIndexPage() {
  useEffect(() => {
    document.title = 'Menu | Bowl Cakes, Waffles, Laban & Dessert Cups | Happy Beginning'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore the Happy Beginning dessert menu in Mogappair East: 500ml bowl cakes, viral Choco Laban, Belgian waffles, Truffle Delight cups, and mini pancakes.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-x-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      {/* Website default background decorative atmosphere (stars, sparkles, floating doodles) */}
      <PageAtmosphere variant="menu-index" />

      {/* Discrete Full-Page Category Slides with Single-Scroll Transitions */}
      <MenuFullPageContainer />

      {/* Bottom Information, Allergens & Online Ordering (Seamlessly reached when scrolling past slide 5) */}
      <div
        id="menu-bottom-content"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 scroll-mt-12"
      >
        {/* In-Store Pricing & Allergen Note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="p-6 rounded-2xl bg-white/75 dark:bg-neutral-900/75 backdrop-blur-md border border-blue-100/60 dark:border-neutral-800 text-xs text-[#3E2F2C] dark:text-slate-300 leading-relaxed space-y-2 shadow-xs"
        >
          <p>
            <strong className="text-[#1E100D] dark:text-white">In-Store Pricing Note:</strong> Prices shown are in-store prices in rupees; prices on delivery platforms may differ. Each item is prepared fresh to order.
          </p>
          <p>
            <strong className="text-[#1E100D] dark:text-white">Allergens:</strong> Our desserts may contain wheat, milk, soy, and nuts (pistachio, hazelnut), and some items may contain egg. Please ask our counter team before ordering if you have any allergies.
          </p>
          <p className="text-[#015de4] dark:text-[#3b82f6] font-semibold">
            {SHOP_INFO.parcelSafeTip}
          </p>
        </motion.div>

        <OrderCtaSection
          title="Ready to Order Online?"
          subtitle="Visit our counter in Mogappair East, or order through our online delivery partners on Zomato and District."
        />
      </div>
    </div>
  )
}
