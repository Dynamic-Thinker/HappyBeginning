import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, MessageCircle, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function OrderOnlinePage() {
  useEffect(() => {
    document.title = 'Order Happy Beginning Desserts Online | Zomato & District | Mogappair'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Order bowl cakes, waffles and laban bowls from Happy Beginning, Mogappair East, on Zomato or District, or take away from the shop.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="general" />

      <div className="relative z-10">
        <PageHeader
          badge="Instant Delivery & Takeaway"
          title="Order Online in Mogappair"
          subtitle="Order our layered bowl cakes, chocolate waffles, and viral Choco Laban bowls on Zomato or District, or message us on WhatsApp."
          breadcrumbs={[{ label: 'Order Online' }]}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-8">
          {/* Dual Ordering Portals (Immediate Initial View) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Zomato Portal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border-2 border-red-100/80 dark:border-red-950/60 shadow-xl flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#E23744] text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-red-500/25">
                  Z
                </div>
                <h2
                  className="text-2xl font-black text-[#1E100D] dark:text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Order on Zomato
                </h2>
                <p className="text-sm text-[#3E2F2C] dark:text-slate-300 leading-relaxed font-light">
                  Direct doorstep delivery across Mogappair East, Mogappair West, Nolambur, Anna Nagar West, and surrounding Chennai localities.
                </p>
                <ul className="text-xs text-[#604E4B] dark:text-slate-400 space-y-1.5 pt-2 font-medium">
                  <li>• Live GPS order tracking</li>
                  <li>• Instant discounts and bank offers</li>
                  <li>• Tamper-proof secure packaging</li>
                </ul>
              </div>

              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#E23744] hover:bg-red-700 active:scale-97 text-white font-bold text-sm shadow-lg shadow-red-500/20 transition-all touch-manipulation"
              >
                <ShoppingBag size={18} />
                <span>Launch Zomato Menu</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* District Portal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border-2 border-slate-200/80 dark:border-neutral-800 shadow-xl flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 text-white flex items-center justify-center font-black text-2xl shadow-lg border border-white/10">
                  <Sparkles size={26} className="text-amber-400" />
                </div>
                <h2
                  className="text-2xl font-black text-[#1E100D] dark:text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Order on District
                </h2>
                <p className="text-sm text-[#3E2F2C] dark:text-slate-300 leading-relaxed font-light">
                  Explore our full dining, dessert counter, and takeaway catalogue with exclusive District member offers.
                </p>
                <ul className="text-xs text-[#604E4B] dark:text-slate-400 space-y-1.5 pt-2 font-medium">
                  <li>• Verified customer reviews &amp; photos</li>
                  <li>• Quick pre-orders for pickup</li>
                  <li>• Exclusive app deals</li>
                </ul>
              </div>

              <a
                href={SHOP_INFO.districtUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 hover:bg-black active:scale-97 text-white font-bold text-sm shadow-lg border border-white/10 transition-all touch-manipulation"
              >
                <Sparkles size={18} className="text-amber-400" />
                <span>Launch District Page</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>

          {/* In-Store Takeaway & WhatsApp Option */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <h3
                className="font-bold text-lg text-[#1E100D] dark:text-white flex items-center gap-2"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                <MessageCircle className="text-[#25D366]" size={20} />
                <span>Prefer WhatsApp Takeaway Pre-order?</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-300 font-light max-w-xl">
                Message our counter in advance and we’ll have your bowl cakes and waffles freshly packed and ready when you arrive. Ask for Parcel-Safe Chocolate!
              </p>
            </div>

            <a
              href={SHOP_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-emerald-600 active:scale-97 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/20 transition-all touch-manipulation shrink-0"
            >
              <MessageCircle size={16} />
              <span>Pre-order on WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
