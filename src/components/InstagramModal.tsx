import { useEffect, useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Instagram,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'
import { ReelDisplayData } from '../utils/instagramReelsService'

interface InstagramModalProps {
  reel: ReelDisplayData | null
  isOpen: boolean
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function InstagramModal({
  reel,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: InstagramModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Reset loading state when active reel changes
  useEffect(() => {
    setIframeLoaded(false)
  }, [reel?.id])

  // Keyboard navigation: Escape to close, Left/Right arrows for circular navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        onPrev()
      } else if (e.key === 'ArrowRight') {
        onNext()
      }
    },
    [isOpen, onClose, onPrev, onNext]
  )

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen || !reel) return null

  // Official Instagram embed URL: https://www.instagram.com/reel/{shortcode}/embed/
  const embedIframeSrc = reel.embedUrl

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-4 overflow-hidden select-none">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Circular Prev Button (Floating to the left of the centered player) */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
          aria-label="Previous reel"
          className="hidden sm:flex absolute left-4 md:left-8 lg:left-14 top-1/2 -translate-y-1/2 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 dark:bg-neutral-900/90 text-slate-800 dark:text-white hover:bg-[#015de4] hover:text-white backdrop-blur-md border border-white/20 shadow-xl items-center justify-center transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95"
        >
          <ChevronLeft size={22} className="-translate-x-0.5" />
        </button>

        {/* Circular Next Button (Floating to the right of the centered player) */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          aria-label="Next reel"
          className="hidden sm:flex absolute right-4 md:right-8 lg:right-14 top-1/2 -translate-y-1/2 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 dark:bg-neutral-900/90 text-slate-800 dark:text-white hover:bg-[#015de4] hover:text-white backdrop-blur-md border border-white/20 shadow-xl items-center justify-center transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95"
        >
          <ChevronRight size={22} className="translate-x-0.5" />
        </button>

        {/* Single Centered Player Panel (Right panel completely removed, non-scrollable) */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Happy Beginning Instagram Reel #${reel.id}`}
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 16 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[390px] sm:max-w-[420px] h-[78vh] sm:h-[84vh] max-h-[740px] bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20 z-10 my-auto flex flex-col justify-center items-center"
          style={{ overflow: 'hidden' }}
        >
          {/* Top Bar with Author Pill & Close Button */}
          <div className="absolute top-3 inset-x-3 z-50 flex items-center justify-between pointer-events-auto">
            {/* Author handle pill */}
            <a
              href={reel.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 text-white backdrop-blur-md border border-white/20 text-xs font-semibold shadow-md transition-all"
            >
              <Instagram size={13} className="text-[#FFB6C8]" />
              <span className="max-w-[170px] truncate">{reel.author || '@happybeginning_'}</span>
              <ExternalLink size={11} className="opacity-70 ml-0.5" />
            </a>

            {/* Close Button on the player panel */}
            <button
              onClick={onClose}
              aria-label="Close reel player"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 cursor-pointer shadow-lg hover:scale-105 active:scale-95 border border-white/20"
            >
              <X size={18} />
            </button>
          </div>

          {/* Official Instagram Embed Iframe (Non-scrollable, fills the centered card) */}
          <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
            <iframe
              ref={iframeRef}
              title={`Instagram Reel ${reel.id}`}
              src={embedIframeSrc}
              className="w-full h-full border-0 overflow-hidden"
              style={{ overflow: 'hidden' }}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
              onLoad={() => setIframeLoaded(true)}
            />

            {/* Loading state indicator before Instagram player renders */}
            {!iframeLoaded && (
              <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center gap-3 text-white pointer-events-none p-6">
                <div className="w-11 h-11 rounded-full border-3 border-white/20 border-t-[#015de4] animate-spin" />
                <span className="text-xs font-semibold text-slate-300">
                  Loading Reel...
                </span>
              </div>
            )}
          </div>

          {/* Mobile Bottom Circular Prev/Next Controls */}
          <div className="sm:hidden absolute bottom-2.5 inset-x-3 z-50 flex items-center justify-between pointer-events-auto">
            <button
              onClick={onPrev}
              className="px-3.5 py-1.5 rounded-full bg-black/70 hover:bg-black text-white text-xs font-semibold backdrop-blur-md border border-white/20 flex items-center gap-1"
            >
              <ChevronLeft size={14} />
              <span>Prev</span>
            </button>

            <span className="text-[11px] font-bold text-white/80 px-2 py-1 rounded-full bg-black/50 backdrop-blur-xs">
              {reel.id} / 15
            </span>

            <button
              onClick={onNext}
              className="px-3.5 py-1.5 rounded-full bg-black/70 hover:bg-black text-white text-xs font-semibold backdrop-blur-md border border-white/20 flex items-center gap-1"
            >
              <span>Next</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
