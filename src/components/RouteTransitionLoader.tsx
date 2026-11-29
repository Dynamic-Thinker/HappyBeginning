import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageWireframe from './PageWireframe'

/** Branded transition for forward internal navigation; history POPs restore instantly. */
export default function RouteTransitionLoader() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const previousKeyRef = useRef(location.key)
  const startedForKeyRef = useRef<string | null>(null)
  const pendingNavigationRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (progressTimerRef.current) clearInterval(progressTimerRef.current)
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current)
    timerRef.current = null
    progressTimerRef.current = null
    finishTimerRef.current = null
  }, [])

  const stopLoading = useCallback(() => {
    clearTimers()
    setIsLoading(false)
    setProgress(0)
    startedForKeyRef.current = null
    pendingNavigationRef.current = false
  }, [clearTimers])

  const triggerLoading = useCallback(() => {
    clearTimers()
    setIsLoading(true)
    setProgress(15)
    progressTimerRef.current = setInterval(() => {
      setProgress((value) => {
        if (value >= 85) {
          if (progressTimerRef.current) clearInterval(progressTimerRef.current)
          progressTimerRef.current = null
          return 85
        }
        return value + 15
      })
    }, 60)
    timerRef.current = setTimeout(() => {
      setProgress(100)
      finishTimerRef.current = setTimeout(stopLoading, 160)
    }, 400)
  }, [clearTimers, stopLoading])

  // Dismiss loader on actual history traversal; do not cover the restored view.
  useEffect(() => {
    if (previousKeyRef.current === location.key) return
    previousKeyRef.current = location.key
    if (navigationType === 'POP') {
      stopLoading()
      return
    }
    // If the URL changed before click interception fired (keyboard navigation etc.),
    // only start a loader for PUSH/REPLACE once for this history entry.
    if (pendingNavigationRef.current) {
      startedForKeyRef.current = location.key
      pendingNavigationRef.current = false
      // The click handler already started the visual transition. Do not restart it.
      return
    }
    if (startedForKeyRef.current !== location.key) {
      startedForKeyRef.current = location.key
      triggerLoading()
    }
  }, [location.key, navigationType, stopLoading, triggerLoading])

  // Immediate feedback for standard internal links. Exclude hashes within the same page,
  // downloads, external links, modified clicks, and links that target a new window.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element)) return

      const anchor = event.target.closest('a')
      if (!anchor || anchor.hasAttribute('download')) return
      const target = anchor.getAttribute('target')
      if (target && target !== '_self') return

      const href = anchor.getAttribute('href')
      if (!href || /^(mailto:|tel:|javascript:)/i.test(href)) return

      let destination: URL
      try {
        destination = new URL(href, window.location.href)
      } catch {
        return
      }
      if (destination.origin !== window.location.origin) return
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return

      // Do not start a transition for links the router will handle as POP (back/forward).
      pendingNavigationRef.current = true
      triggerLoading()
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [triggerLoading])

  useEffect(() => () => clearTimers(), [clearTimers])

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
          <div className="fixed top-0 inset-x-0 h-1 z-[1000000] bg-blue-100/40 dark:bg-neutral-800/60 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#015de4] via-[#FF4D6D] to-[#F59E0B] shadow-[0_0_12px_rgba(1,93,228,0.7)]"
              style={{ width: `${progress}%`, transition: 'width 0.15s ease-out' }}
            />
          </div>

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
              <img src="/assets/logo/logo.svg" alt="Happy Beginning" className="w-8 h-8 object-contain drop-shadow" onError={(event) => { (event.target as HTMLImageElement).src = '/logo.svg' }} />
            </div>
            <p className="text-xs font-black tracking-wider uppercase text-[#015de4] dark:text-[#3b82f6]" style={{ fontFamily: 'var(--font-heading)' }}>
              Happy Beginning
            </p>
            <p className="text-[11px] font-medium text-[#604E4B] dark:text-slate-300 mt-1">Loading sweet beginnings...</p>
          </motion.div>

          <div className="w-full h-full overflow-hidden opacity-85 dark:opacity-75"><PageWireframe /></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
