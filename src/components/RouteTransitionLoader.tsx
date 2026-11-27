import { useEffect, useState, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageWireframe from './PageWireframe'

/**
 * RouteTransitionLoader
 * Intercepts internal link clicks and location changes across the whole website,
 * displaying a full-page architectural wireframe with brand spinner & progress bar
 * during navigation, while preserving all actual page contents and animations.
 */
export default function RouteTransitionLoader() {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const prevPathRef = useRef(location.pathname)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const triggerLoading = () => {
    setIsLoading(true)
    setProgress(15)

    // Clear existing timers
    if (timerRef.current) clearTimeout(timerRef.current)
    if (progressTimerRef.current) clearInterval(progressTimerRef.current)

    // Animate progress smoothly across top bar
    progressTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 85) {
          if (progressTimerRef.current) clearInterval(progressTimerRef.current)
          return 85
        }
        return prev + 15
      })
    }, 60)

    // Complete loading after ~420ms
    timerRef.current = setTimeout(() => {
      setProgress(100)
      setTimeout(() => {
        setIsLoading(false)
        setProgress(0)
      }, 160)
    }, 400)
  }

  // Trigger loading when location.pathname changes
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname
      triggerLoading()
    }
  }, [location.pathname])

  // Also intercept internal link clicks immediately for snappy feedback
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      // Find closest anchor tag
      const anchor = (e.target as HTMLElement).closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      const target = anchor.getAttribute('target')
      const isModified = e.metaKey || e.altKey || e.ctrlKey || e.shiftKey

      // Only handle internal router links (not new tabs, anchors, tel/mail, or externals)
      if (
        !isModified &&
        target !== '_blank' &&
        href &&
        !href.startsWith('#') &&
        !href.startsWith('mailto:') &&
        !href.startsWith('tel:') &&
        !href.startsWith('http://') &&
        !href.startsWith('https://')
      ) {
        // Only trigger if navigating to a different destination
        const currentPath = window.location.pathname
        const targetPath = href.split('?')[0].split('#')[0]
        if (targetPath && targetPath !== currentPath) {
          triggerLoading()
        }
      }
    }

    document.addEventListener('click', handleDocumentClick, { capture: true })
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true })
      if (timerRef.current) clearTimeout(timerRef.current)
      if (progressTimerRef.current) clearInterval(progressTimerRef.current)
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="route-wireframe-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-[999999] pointer-events-none select-none overflow-hidden"
          style={{ backgroundColor: 'var(--color-bg)' }}
          aria-hidden="true"
        >
          {/* Top Progress Bar */}
          <div className="fixed top-0 inset-x-0 h-1 z-[1000000] bg-blue-100/40 dark:bg-neutral-800/60 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#015de4] via-[#FF4D6D] to-[#F59E0B] shadow-[0_0_12px_rgba(1,93,228,0.7)]"
              style={{
                width: `${progress}%`,
                transition: 'width 0.15s ease-out',
              }}
            />
          </div>

          {/* Centered Floating Brand Glass Badge */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000000] flex flex-col items-center justify-center px-6 py-5 rounded-3xl bg-white/95 dark:bg-neutral-900/95 border border-blue-200/80 dark:border-neutral-700 shadow-[0_24px_50px_rgba(1,93,228,0.22)] backdrop-blur-md text-center max-w-[280px]"
          >
            <div className="relative w-14 h-14 mb-3 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-3 border-blue-100 dark:border-neutral-800" />
              <div className="absolute inset-0 rounded-full border-3 border-transparent border-t-[#015de4] dark:border-t-[#3b82f6] animate-spin" />
              <img
                src="/assets/logo/logo.svg"
                alt="Happy Beginning"
                className="w-8 h-8 object-contain drop-shadow"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src = '/logo.svg'
                }}
              />
            </div>
            <p
              className="text-xs font-black tracking-wider uppercase text-[#015de4] dark:text-[#3b82f6]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Happy Beginning
            </p>
            <p className="text-[11px] font-medium text-[#604E4B] dark:text-slate-300 mt-1">
              Loading sweet beginnings...
            </p>
          </motion.div>

          {/* Full-Page Architectural Wireframe Layout */}
          <div className="w-full h-full overflow-hidden opacity-85 dark:opacity-75">
            <PageWireframe />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
