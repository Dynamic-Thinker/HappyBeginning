import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import OrderCtaSection from '../components/menu/OrderCtaSection'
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
    const pageUrl = window.location.href
    if(pageUrl.includes('#stick-waffles')) {
      const stickWafflesSection = document.getElementById('stick-waffles')
      if (stickWafflesSection) {
        stickWafflesSection.scrollIntoView({ behavior: 'smooth' })
      }
    }
    if(pageUrl.includes('#mini-pancakes')) {
      const miniPancakesSection = document.getElementById('mini-pancakes')
      if (miniPancakesSection) {
        miniPancakesSection.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="product" />

      <div className="relative z-10" id ="stick-waffles">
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

          <br id="mini-pancakes" />
          <br />
          <hr className="border-[#E9DCD6] dark:border-[#1A1F2B]" />
          <br />
          <br />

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

          <OrderCtaSection
            title="Ready to Order Your Mini Pancakes?"
            subtitle="Enjoy fresh desserts at our Mogappair East counter, or order online directly through Zomato and District."
          />
        </div>
      </div>
    </div>
  )
}
