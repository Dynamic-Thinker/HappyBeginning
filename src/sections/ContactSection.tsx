import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Sparkles, ChevronDown, Check } from 'lucide-react'

const INQUIRY_OPTIONS = [
  { value: 'Table Reservation', label: 'Table Reservation' },
  { value: 'Celebration & Cake Order', label: 'Celebration & Custom Cake' },
  { value: 'Bulk Desserts & Catering', label: 'Party & Event Catering' },
  { value: 'Franchise Opportunity', label: 'Franchise Inquiry' },
  { value: 'Chef Workshop', label: 'Artisan Workshop' },
]

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Table Reservation',
    message: '',
  })

  // Close custom dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 relative" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Visit &amp; Connect</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black mt-2 mb-4 text-[#015de4] dark:text-[#3b82f6]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Let’s Begin Something Sweet
          </h2>
          <p
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-light"
          >
            Craving our signature treats or planning a dessert celebration? We would love to welcome you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Info Card (Left 5 cols) - Pure White Surface, Cobalt & Ice Blue */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl p-8 sm:p-10 shadow-xl border-2 border-blue-100 dark:border-blue-900/40 relative overflow-hidden bg-white dark:bg-[#111827]"
          >
            {/* Top decorative accent bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#015de4] via-[#2563eb] to-[#00aaff]" />

            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-xs font-bold mb-8 border border-emerald-200 dark:border-emerald-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>BOUTIQUE OPEN NOW</span>
            </div>

            <h3
              className="text-2xl sm:text-3xl font-black mb-7 text-[#015de4] dark:text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Flagship Parlour
            </h3>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#c3d7f5] dark:bg-[#1e2d4a] flex items-center justify-center text-[#015de4] dark:text-[#3b82f6] shrink-0 shadow-sm">
                  <MapPin size={22} className="stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6]">
                    Location
                  </h4>
                  <p className="text-base font-bold mt-1 text-[#1e293b] dark:text-gray-100 leading-snug">
                    12 Sweet Street, Boulevard Avenue, Bengaluru 560001
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#c3d7f5] dark:bg-[#1e2d4a] flex items-center justify-center text-[#015de4] dark:text-[#3b82f6] shrink-0 shadow-sm">
                  <Clock size={22} className="stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6]">
                    Serving Hours
                  </h4>
                  <p className="text-sm sm:text-base font-semibold mt-1 text-slate-700 dark:text-gray-200">
                    Mon – Thu: 11:00 AM – 11:30 PM<br />
                    Fri – Sun: 10:30 AM – 1:00 AM
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#c3d7f5] dark:bg-[#1e2d4a] flex items-center justify-center text-[#015de4] dark:text-[#3b82f6] shrink-0 shadow-sm">
                  <Phone size={22} className="stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6]">
                    Direct Hotline
                  </h4>
                  <p className="text-base font-black mt-1 text-[#015de4] dark:text-[#3b82f6]">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#c3d7f5] dark:bg-[#1e2d4a] flex items-center justify-center text-[#015de4] dark:text-[#3b82f6] shrink-0 shadow-sm">
                  <Mail size={22} className="stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6]">
                    Email Inquiries
                  </h4>
                  <p className="text-sm sm:text-base font-semibold mt-1 text-slate-700 dark:text-gray-200">
                    hello@happybeginning.com
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="mt-8 pt-6 border-t border-blue-100 dark:border-gray-800 flex flex-wrap gap-3">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#015de4] hover:bg-[#013ec4] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-95"
              >
                <Phone size={14} /> Call Parlour
              </a>
              <button
                onClick={() => alert('Opening parlor coordinates in Google Maps...')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#015de4] text-[#015de4] dark:text-[#3b82f6] dark:border-[#3b82f6] hover:bg-[#015de4] hover:text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <MapPin size={14} /> Directions
              </button>
            </div>
          </motion.div>

          {/* Form (Right 7 cols) - Pure White Inputs, High Contrast Blue & Slate */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl p-8 sm:p-10 shadow-xl border-2 border-blue-100 dark:border-blue-900/40 relative overflow-hidden bg-white dark:bg-[#111827]"
          >
            {/* Top decorative accent bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#015de4] via-[#2563eb] to-[#00aaff]" />

            <h3
              className="text-2xl sm:text-3xl font-black mb-2 text-[#015de4] dark:text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Send Us a Message
            </h3>
            <p className="text-sm font-normal text-slate-600 dark:text-slate-300 mb-8">
              Leave your details below and our dessert sommelier will connect with you promptly.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-blue-50 dark:bg-blue-950/50 border-2 border-[#015de4] p-8 rounded-2xl text-center my-6"
              >
                <CheckCircle2 className="w-14 h-14 text-[#015de4] mx-auto mb-3" />
                <h4 className="text-2xl font-bold text-[#015de4] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Sweet Request Received!
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  Thank you for reaching out. We will connect with you very soon with sweetness!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider mb-2 text-[#015de4] dark:text-[#3b82f6]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border-2 border-blue-200 bg-white text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:border-[#015de4] dark:bg-gray-800 dark:border-gray-700 dark:text-white transition-all text-sm shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider mb-2 text-[#015de4] dark:text-[#3b82f6]">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 90000 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border-2 border-blue-200 bg-white text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:border-[#015de4] dark:bg-gray-800 dark:border-gray-700 dark:text-white transition-all text-sm shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider mb-2 text-[#015de4] dark:text-[#3b82f6]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border-2 border-blue-200 bg-white text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:border-[#015de4] dark:bg-gray-800 dark:border-gray-700 dark:text-white transition-all text-sm shadow-sm"
                    />
                  </div>

                  <div className="relative" ref={dropdownRef}>
                    <label className="block text-xs font-black uppercase tracking-wider mb-2 text-[#015de4] dark:text-[#3b82f6]">
                      Inquiry Type
                    </label>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="w-full px-4 py-3.5 rounded-2xl border-2 border-blue-200 bg-white text-slate-900 font-semibold focus:outline-none focus:border-[#015de4] dark:bg-gray-800 dark:border-gray-700 dark:text-white transition-all text-sm shadow-sm flex items-center justify-between cursor-pointer"
                      aria-haspopup="listbox"
                      aria-expanded={dropdownOpen}
                    >
                      <span className="truncate">
                        {INQUIRY_OPTIONS.find(o => o.value === formData.category)?.label || formData.category}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-[#015de4] dark:text-blue-400 transition-transform duration-200 shrink-0 ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <input type="hidden" name="category" value={formData.category} />

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute z-50 left-0 right-0 mt-2 p-1.5 rounded-2xl bg-white dark:bg-gray-900 border-2 border-blue-100 dark:border-blue-900 shadow-2xl overflow-hidden list-none"
                          role="listbox"
                        >
                          {INQUIRY_OPTIONS.map((opt) => {
                            const isSelected = formData.category === opt.value
                            return (
                              <li
                                key={opt.value}
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setFormData({ ...formData, category: opt.value })
                                  setDropdownOpen(false)
                                }}
                                className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between cursor-pointer transition-colors duration-150 ${
                                  isSelected
                                    ? 'bg-[#015de4] text-white shadow-sm'
                                    : 'text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-[#015de4] dark:hover:text-blue-300'
                                }`}
                              >
                                <span>{opt.label}</span>
                                {isSelected && <Check size={16} className="text-white shrink-0" />}
                              </li>
                            )
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider mb-2 text-[#015de4] dark:text-[#3b82f6]">
                    Special Requests or Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what you are celebrating, your dessert preferences, or guest count..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border-2 border-blue-200 bg-white text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:border-[#015de4] dark:bg-gray-800 dark:border-gray-700 dark:text-white transition-all text-sm resize-none shadow-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#015de4] via-[#2563eb] to-[#00aaff] hover:from-[#013ec4] hover:to-[#015de4] text-white font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-500/30 hover:shadow-xl hover:scale-[1.01] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  <span>Send Sweet Inquiry</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
