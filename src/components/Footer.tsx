import { Heart, Instagram, Facebook, Phone, ArrowUp } from 'lucide-react'
import { getLenis } from '../hooks/useLenis'

export default function Footer() {
  const scrollToTop = () => {
    window.dispatchEvent(new CustomEvent('app:go-slide', { detail: { index: 0 } }))
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.0 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNav = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer id="site-footer" className="relative text-white overflow-hidden" style={{ backgroundColor: '#015de4' }}>
      {/* Wave decorative top line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/15">
          {/* Col 1 & 2: Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="Happy Beginning Logo"
                className="w-12 h-12 object-contain drop-shadow-md rounded-full bg-white p-0.5"
              />
              <div>
                <span className="font-extrabold text-2xl tracking-tight block" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Happy Beginning
                </span>
                <span className="text-xs uppercase tracking-widest text-blue-200">
                  Artisan Desserts &amp; Shakes
                </span>
              </div>
            </div>

            <p className="text-white/80 text-sm leading-relaxed max-w-sm">
              Crafted in the spirit of pure indulgence. Every scoop, swirl, and bite is prepared with unmatched passion, honoring traditional sweetness with contemporary flair.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#015de4] flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#015de4] flex items-center justify-center transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#015de4] flex items-center justify-center transition-all duration-200"
                aria-label="WhatsApp"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => handleNav('#menu')} className="hover:text-blue-200 transition-colors">
                  Full Menu
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('#about')} className="hover:text-blue-200 transition-colors">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('#gallery')} className="hover:text-blue-200 transition-colors">
                  Dessert Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('#contact')} className="hover:text-blue-200 transition-colors">
                  Locations &amp; Contact
                </button>
              </li>
              <li>
                <button onClick={scrollToTop} className="hover:text-blue-200 transition-colors">
                  Back to Top
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Delights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-6">
              Signatures
            </h4>
            <ul className="space-y-3 text-sm text-white/85">
              <li>Belgian Waffle Stacks</li>
              <li>Lotus Biscoff Shakes</li>
              <li>Alphonso Sticky Rice</li>
              <li>Warm Molten Lava Ganache</li>
              <li>Baked Kunafa Delights</li>
            </ul>
          </div>

          {/* Col 5: Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-6">
              Sweet Club
            </h4>
            <p className="text-xs text-white/80 leading-relaxed mb-4">
              Get secret chef specials, new shake launches, and celebration surprises delivered to your inbox.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Happy Beginning Sweet Club!'); }} className="space-y-2">
              <input
                type="email"
                required
                placeholder="your.email@example.com"
                className="w-full px-4 py-2.5 rounded-full bg-white/10 placeholder-white/50 text-white text-xs border border-white/20 focus:outline-none focus:bg-white/20 transition-all"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-white text-[#015de4] text-xs font-bold hover:bg-blue-50 transition-all shadow-md"
              >
                Join Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© {new Date().getFullYear()} Happy Beginning. All rights reserved.</p>

          <div className="flex items-center gap-1 text-white/80">
            <span>Crafted with</span>
            <Heart size={14} className="text-rose-300 fill-rose-300" />
            <span>for dessert connoisseurs everywhere</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white"
          >
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
