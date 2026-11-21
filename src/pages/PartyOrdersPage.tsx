import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, MessageCircle, Calendar, Users, Cake, Phone, CheckCircle2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function PartyOrdersPage() {
  useEffect(() => {
    document.title = 'Party & Bulk Orders | Happy Beginning Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Celebration boxes, birthday party desserts, and bulk orders of bowl cakes and mini pancakes at Happy Beginning Mogappair East.'
      )
    }
  }, [])

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Celebrations &amp; Bulk Orders"
        title="Party and Bulk Orders"
        subtitle="Make your birthdays, office events, and family celebrations memorable with customized boxes of bowl cakes and mini pancakes."
        breadcrumbs={[{ label: 'Party Orders' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        {/* Intro Guidance from PDF */}
        <div className="p-8 rounded-3xl bg-blue-50/70 dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800 space-y-4 text-center">
          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
            Message us on WhatsApp with your event date, number of guests, and favourite flavours. Our team will guide you on the best combination of dessert bowls, brownie cups, and mini pancakes, along with preparation notice.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/919080488727?text=Hi%20Happy%20Beginning,%20I%20would%20like%20to%20inquire%20about%20a%20party%20or%20bulk%20dessert%20order!"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 active:scale-98 transition-all"
            >
              <MessageCircle size={18} />
              <span>Inquire on WhatsApp (+91 90804 88727)</span>
            </a>
          </div>
        </div>

        {/* 3 Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
              1
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Choose Your Format</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Mix and match 500 ml layered bowl cakes, Truffle Delight brownie cups, and boxes of 12 mini pancakes.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
              2
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Select Flavours</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Pick popular crowd-pleasers like Trippy Triple Chocolate, Belgium Chocolate, Nutella, and Lotus Biscoff.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
              3
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Pickup or Delivery</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We pack every item in sturdy travel-ready containers with Parcel-Safe Chocolate to ensure pure indulgence.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
