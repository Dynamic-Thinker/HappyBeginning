import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Navigation, Sparkles, MessageCircle, CreditCard, ShieldCheck, Wifi, Car } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function FindUsSection({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="locations" className={`${hideHeader ? 'py-6 sm:py-8' : 'py-24'} relative scroll-mt-20`} style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (Hidden on dedicated Find Us page to prevent duplicate headings) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
              <Sparkles size={14} />
              <span>Visit Us in Chennai</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-black text-[#015de4] dark:text-[#3b82f6]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Visit Happy Beginning in Mogappair East
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              Happy Beginning is at Block 10, Pari Salai, Mogappair East, Chennai 600037, near the 7H bus depot and opposite A2B. We serve dessert lovers across Mogappair, Nolambur, Padi, and Anna Nagar.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Store Details & Fast Actions (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Info Cards */}
            <div className="space-y-4">
              {/* Address Card */}
              <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-[#015de4] dark:text-[#3b82f6] flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Store Address</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {SHOP_INFO.address}
                    </p>
                    <p className="text-xs text-[#015de4] dark:text-[#3b82f6] font-semibold mt-1">
                      {SHOP_INFO.landmark}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Opening Hours</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                      Every Day: <span className="font-bold text-slate-900 dark:text-white">2:00 PM – 11:00 PM</span>
                    </p>
                    <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Fresh Batches Made Daily
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Contact Card */}
              <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Direct Contacts</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Mobile: <a href={`tel:${SHOP_INFO.phoneCall}`} className="font-bold text-[#015de4] hover:underline">{SHOP_INFO.phonePrimary}</a>
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Support: <span className="font-medium">{SHOP_INFO.phoneSecondary}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-neutral-900/70 border border-blue-100 dark:border-neutral-800 flex flex-wrap gap-2 text-xs font-semibold text-[#1E100D] dark:text-slate-200">
                <span className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 px-3 py-1.5 rounded-full shadow-xs border border-blue-100/60 dark:border-neutral-700">
                  <Car size={14} className="text-[#015de4] dark:text-[#3b82f6]" /> Parking Spaces
                </span>
                <span className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 px-3 py-1.5 rounded-full shadow-xs border border-blue-100/60 dark:border-neutral-700">
                  <Wifi size={14} className="text-[#015de4] dark:text-[#3b82f6]" /> Free Wi-Fi
                </span>
                <span className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 px-3 py-1.5 rounded-full shadow-xs border border-blue-100/60 dark:border-neutral-700">
                  <ShieldCheck size={14} className="text-emerald-600" /> Hygiene Certified
                </span>
                <span className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 px-3 py-1.5 rounded-full shadow-xs border border-blue-100/60 dark:border-neutral-700">
                  <CreditCard size={14} className="text-[#015de4] dark:text-[#3b82f6]" /> UPI &amp; Cards
                </span>
                <span className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 px-3 py-1.5 rounded-full shadow-xs border border-blue-100/60 dark:border-neutral-700">
                  🥡 Parcel-Safe Takeaway
                </span>
                <span className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 px-3 py-1.5 rounded-full shadow-xs border border-blue-100/60 dark:border-neutral-700">
                  🌱 Egg &amp; Eggless Options
                </span>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#015de4] text-white text-sm font-bold shadow-md hover:bg-blue-700 active:scale-98 transition-all"
              >
                <Navigation size={18} />
                <span>Get Directions</span>
              </a>

              <a
                href={SHOP_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#25D366] text-white text-sm font-bold shadow-md hover:bg-emerald-600 active:scale-98 transition-all"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Google Map & Visual Card (7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-md bg-white dark:bg-neutral-900 flex flex-col min-h-[420px]">
            {/* Map Frame */}
            <div className="relative w-full h-full min-h-[380px] lg:min-h-0 flex-1">
              <iframe
                title="Happy Beginning Mogappair East Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.136340243224!2d80.174625!3d13.084722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263d91cf99b99%3A0xb3f68d9db90623a8!2sBlock%2010%2C%20Pari%20Salai%2C%20Mogappair%20East%2C%20Chennai%2C%20Tamil%20Nadu%20600037!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Map Floating Route Badge */}
              <div className="absolute top-4 left-4 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-slate-100 dark:border-neutral-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#015de4] text-white flex items-center justify-center font-bold text-xs">
                  HB
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Happy Beginning Mogappair</div>
                  <div className="text-[11px] text-slate-500">Opposite A2B • Near 7H Depot</div>
                </div>
              </div>
            </div>

            {/* Bottom Bar inside Map Column */}
            <div className="p-4 bg-slate-50 dark:bg-neutral-900/90 border-t border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Takeaway Tip:</span> Ask for <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Parcel-Safe Chocolate</span> for the best taste on the go.
              </div>
              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#015de4] dark:text-[#3b82f6] font-bold hover:underline shrink-0"
              >
                Open in Google Maps App →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
