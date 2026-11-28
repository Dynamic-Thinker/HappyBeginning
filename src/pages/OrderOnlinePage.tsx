import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, MessageCircle, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import { SHOP_INFO } from '../data/happyBeginningData'
import { SkeletonImage } from '../components/Skeleton'

export default function OrderOnlinePage() {
  useEffect(() => {
    document.title = 'Order Happy Beginning Desserts Online | Zomato & Swiggy | Mogappair'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Order bowl cakes, waffles and laban bowls from Happy Beginning, Mogappair East, on Zomato or Swiggy, or take away from the shop.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="general" />

      <div className="relative z-10">
        <PageHeader
          badge="Instant Delivery & Takeaway"
          title="Order Online"
          subtitle="Now delivering on Swiggy, Zomato, and District."
          breadcrumbs={[{ label: 'Order Online' }]}
        />

        <div id="delivery-partners" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-8">
          {/* 3 Food Delivery Partners: Swiggy (#1), Zomato (#2), District (#3) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Swiggy Card (First) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border-2 border-orange-100/80 dark:border-orange-950/60 shadow-xl flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-4">
                <SkeletonImage
                  src="/assets/delivery/swiggy.svg"
                  alt="Swiggy"
                  containerClassName="w-14 h-14 rounded-2xl shadow-md"
                  className="w-14 h-14 rounded-2xl object-contain"
                />
                <h2
                  className="text-2xl font-black text-[#1E100D] dark:text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Order on Swiggy
                </h2>
                <p className="text-sm text-[#3E2F2C] dark:text-slate-300 leading-relaxed font-light">
                  Fresh bowl cakes, waffles, and desserts delivered to your door.
                </p>
              </div>

              <a
                href={SHOP_INFO.swiggyUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#FC8019] hover:bg-[#E06D0C] active:scale-97 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all touch-manipulation"
              >
                <ShoppingBag size={18} />
                <span>Order on Swiggy</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* 2. Zomato Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border-2 border-red-100/80 dark:border-red-950/60 shadow-xl flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-4">
                <SkeletonImage
                  src="/assets/delivery/zomato.svg"
                  alt="Zomato"
                  containerClassName="w-14 h-14 rounded-2xl shadow-md"
                  className="w-14 h-14 rounded-2xl object-contain"
                />
                <h2
                  className="text-2xl font-black text-[#1E100D] dark:text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Order on Zomato
                </h2>
                <p className="text-sm text-[#3E2F2C] dark:text-slate-300 leading-relaxed font-light">
                  Direct doorstep delivery across Mogappair, Nolambur, and Anna Nagar.
                </p>
              </div>

              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#E23744] hover:bg-[#CB202D] active:scale-97 text-white font-bold text-sm shadow-lg shadow-red-500/25 transition-all touch-manipulation"
              >
                <ShoppingBag size={18} />
                <span>Order on Zomato</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* 3. District Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border-2 border-slate-200/80 dark:border-neutral-800 shadow-xl flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-4">
                <SkeletonImage
                  src="/assets/delivery/district.png"
                  alt="District"
                  containerClassName="w-14 h-14 rounded-2xl shadow-md"
                  className="w-14 h-14 rounded-2xl object-contain"
                />
                <h2
                  className="text-2xl font-black text-[#1E100D] dark:text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Order on District
                </h2>
                <p className="text-sm text-[#3E2F2C] dark:text-slate-300 leading-relaxed font-light">
                  Explore our dine-in, takeaway, and counter menu with exclusive member offers.
                </p>
              </div>

              <a
                href={SHOP_INFO.districtUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 hover:bg-black active:scale-97 text-white font-bold text-sm shadow-lg transition-all touch-manipulation"
              >
                <Sparkles size={18} className="text-amber-400" />
                <span>Order on District</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>

          {/* In-Store Takeaway & WhatsApp Option */}
          <motion.div
            id="takeaway-whatsapp"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <h3
                className="font-bold text-lg text-[#1E100D] dark:text-white flex items-center gap-2"
                style={{ fontFamily: 'var(--font-heading)' }}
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
