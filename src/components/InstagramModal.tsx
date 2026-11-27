import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Instagram,
  ExternalLink,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from 'lucide-react'
import { ReelDisplayData } from '../utils/instagramReelsService'
import { Skeleton } from './Skeleton'

interface InstagramModalProps {
  reel: ReelDisplayData | null
  isOpen: boolean
  onClose: () => void
  onNext?: () => void
  onPrev?: () => void
}

export default function InstagramModal({
  reel,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: InstagramModalProps) {
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [videoError, setVideoError] = useState(false)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Touch swipe gesture refs for mobile view
  const touchStartXRef = useRef(0)
  const touchStartYRef = useRef(0)
  const touchStartTimeRef = useRef(0)

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return
    touchStartXRef.current = e.touches[0].clientX
    touchStartYRef.current = e.touches[0].clientY
    touchStartTimeRef.current = Date.now()
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartXRef.current) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current
    const deltaTime = Date.now() - touchStartTimeRef.current

    // Horizontal swipe gesture detection: >40px horizontal distance, mostly horizontal ratio, within 750ms
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2 && deltaTime < 750) {
      if (deltaX < 0) {
        // Swiped Left -> Advance to next reel
        onNext?.()
      } else {
        // Swiped Right -> Go to previous reel
        onPrev?.()
      }
    }

    touchStartXRef.current = 0
    touchStartYRef.current = 0
  }

  // Reset video and autoplay on open or reel change
  useEffect(() => {
    if (!isOpen || !reel) return

    setVideoError(false)
    setIsVideoLoaded(false)
    setIsPlaying(true)

    // Attempt instant autoplay
    const timer = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0
        videoRef.current.play().then(() => {
          setIsPlaying(true)
        }).catch(() => {
          // If browser policy blocked unmuted, mute and play
          if (videoRef.current) {
            videoRef.current.muted = true
            setIsMuted(true)
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
          }
        })
      }
    }, 50)

    return () => clearTimeout(timer)
  }, [isOpen, reel?.id])

  // Escape key to close modal
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !reel) return null

  const videoSrc = reel.videoUrl || `/assets/instagram/reel_${reel.id}.mp4`

  const togglePlayPause = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
    }
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 overflow-hidden select-none">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Single Centered Player Panel (Strictly centered, clear of any header bar) */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Happy Beginning Instagram Reel #${reel.id}`}
          initial={{ opacity: 0, scale: 0.93, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 14 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-[360px] sm:max-w-[390px] h-[72vh] sm:h-[76vh] max-h-[620px] bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20 z-10 my-auto mx-auto flex flex-col justify-center items-center"
          style={{ overflow: 'hidden', touchAction: 'pan-y' }}
        >
          {/* =============================================================== */}
          {/* TOP GLASS OVERLAY BLOCK: Hides Instagram top bar, preserves     */}
          {/* redirect link and close button                                  */}
          {/* =============================================================== */}
          <div className="absolute top-0 inset-x-0 h-14 sm:h-16 z-40 bg-gradient-to-b from-black/90 via-black/80 to-transparent backdrop-blur-md px-3.5 sm:px-4 flex items-center justify-between pointer-events-auto border-b border-white/10">
            {/* Redirect link to Instagram Reel */}
            <a
              href={reel.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 text-xs font-semibold shadow-md transition-all active:scale-95"
            >
              <Instagram size={13} className="text-[#FFB6C8]" />
              <span className="max-w-[170px] truncate">{reel.author || '@happybeginning_'}</span>
              <ExternalLink size={11} className="opacity-70 ml-0.5" />
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close reel player"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 cursor-pointer shadow-md hover:scale-105 active:scale-95 border border-white/20"
            >
              <X size={17} />
            </button>
          </div>

          {/* =============================================================== */}
          {/* CENTER: Reel Player (Native Video with Instant Autoplay)        */}
          {/* =============================================================== */}
          <div
            onClick={togglePlayPause}
            className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden cursor-pointer"
          >
            {!videoError ? (
              <>
                {!isVideoLoaded && (
                  <Skeleton className="absolute inset-0 w-full h-full z-10" />
                )}
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={reel.coverImage}
                  autoPlay
                  playsInline
                  loop
                  muted={isMuted}
                  className={`w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${
                    isVideoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoadedData={() => setIsVideoLoaded(true)}
                  onError={() => setVideoError(true)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
              </>
            ) : (
              /* Fallback to Embed if video file fails */
              <iframe
                title={`Instagram Reel ${reel.id}`}
                src={reel.embedUrl}
                className="w-full h-full border-0 overflow-hidden"
                style={{ overflow: 'hidden' }}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
              />
            )}

            {/* Subtle Play/Pause Overlay Indicator on click */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/35 flex items-center justify-center pointer-events-none z-30 transition-opacity">
                <div className="w-14 h-14 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md border border-white/25 shadow-xl">
                  <Play size={24} className="translate-x-0.5" />
                </div>
              </div>
            )}
          </div>

          {/* =============================================================== */}
          {/* BOTTOM GLASS OVERLAY BLOCK: Hides Instagram like/comment footer, */}
          {/* provides sleek volume toggle and clean reel caption              */}
          {/* =============================================================== */}
          <div className="absolute bottom-0 inset-x-0 h-18 sm:h-20 z-40 bg-gradient-to-t from-black/95 via-black/85 to-transparent backdrop-blur-md px-4 py-2.5 flex flex-col justify-end pointer-events-auto border-t border-white/10">
            <div className="flex items-center justify-between gap-3">
              {/* Caption Preview & Location */}
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center gap-1.5 text-white/95 text-xs font-bold truncate">
                  <span className="w-2 h-2 rounded-full bg-[#015de4] shrink-0 animate-pulse" />
                  <span className="truncate">Happy Beginning Mogappair East</span>
                </div>
                <p className="text-[11px] text-slate-300 font-normal truncate mt-0.5">
                  {reel.caption.replace(/#\S+/g, '').replace(/\n/g, ' ').trim() || 'Watch handcrafted desserts & guest celebrations.'}
                </p>
              </div>

              {/* Sound Toggle (Mute / Unmute) */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setIsMuted((prev) => !prev)
                  if (videoRef.current) {
                    videoRef.current.muted = !isMuted
                  }
                }}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center backdrop-blur-md transition-all duration-150 shrink-0 border border-white/25 active:scale-95 cursor-pointer shadow-md"
              >
                {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
