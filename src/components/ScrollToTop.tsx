import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

type ScrollPosition = { x: number; y: number }

// Key by React Router history-entry key, not pathname: the same route can be
// visited from multiple places and each browser-history entry has its own state.
const positionStore = new Map<string, ScrollPosition>()
const STORAGE_KEY = 'hb:scroll-positions:v2'

function loadStoredPositions(): Map<string, ScrollPosition> {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, ScrollPosition>
    return new Map(Object.entries(parsed))
  } catch {
    return new Map()
  }
}

function persistPositions() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(positionStore)))
  } catch {
    // Storage may be disabled or full; in-memory restoration remains available.
  }
}

function currentPosition(): ScrollPosition {
  return { x: window.scrollX, y: window.scrollY }
}

function applyPosition(position: ScrollPosition) {
  window.scrollTo({ left: position.x, top: position.y, behavior: 'instant' as ScrollBehavior })
}

function findHashTarget(hash: string): HTMLElement | null {
  if (!hash || hash === '#') return null
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)))
  } catch {
    return document.getElementById(hash.slice(1))
  }
}

export default function ScrollToTop() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previousKeyRef = useRef(location.key)
  const restoringRef = useRef(false)
  const frameRef = useRef<number | null>(null)

  // Disable the browser's competing native restore; this component owns POP restore.
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  // Save the current history entry continuously and on page/tab exit.
  useLayoutEffect(() => {
    const save = () => {
      if (restoringRef.current || !previousKeyRef.current) return
      positionStore.set(previousKeyRef.current, currentPosition())
      persistPositions()
    }

    window.addEventListener('scroll', save, { passive: true })
    window.addEventListener('pagehide', save)
    document.addEventListener('visibilitychange', save)
    return () => {
      save()
      window.removeEventListener('scroll', save)
      window.removeEventListener('pagehide', save)
      document.removeEventListener('visibilitychange', save)
    }
  }, [])

  useLayoutEffect(() => {
    const outgoingKey = previousKeyRef.current
    if (outgoingKey && !restoringRef.current) {
      positionStore.set(outgoingKey, currentPosition())
      persistPositions()
    }
    previousKeyRef.current = location.key
    restoringRef.current = true

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)

    const persisted = loadStoredPositions()
    const savedDestination = positionStore.get(location.key) ?? persisted.get(location.key)
    const isPopWithSavedPosition = navigationType === 'POP' && Boolean(savedDestination)

    // A POP must restore the user's last actual offset, even if this entry has a
    // hash. Only a fresh PUSH/REPLACE to a hash should navigate to the anchor.
    const restoreHash = !isPopWithSavedPosition && Boolean(location.hash)
    const targetPosition = savedDestination ?? { x: 0, y: 0 }
    const startedAt = performance.now()
    let finished = false
    let resizeObserver: ResizeObserver | null = null
    let safetyTimer: number | null = null

    const finish = () => {
      if (finished) return
      finished = true
      restoringRef.current = false
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
      frameRef.current = null
      resizeObserver?.disconnect()
      if (safetyTimer !== null) window.clearTimeout(safetyTimer)
    }

    const applyRestoration = () => {
      if (finished) return

      if (restoreHash) {
        const target = findHashTarget(location.hash)
        if (target) {
          target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
          finish()
          return
        }
      } else {
        applyPosition(targetPosition)
        const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        const positionIsReachable = targetPosition.y <= maxScrollY + 1
        const positionIsApplied = Math.abs(window.scrollY - targetPosition.y) <= 1
        if (positionIsReachable && positionIsApplied) {
          // A couple of animation frames allow React's lazy page commit to settle.
          if (performance.now() - startedAt > 100) finish()
        }
      }

      if (performance.now() - startedAt > 2500) {
        // Do not hold the restoration observer indefinitely if some page content
        // never finishes loading; the best available position has already applied.
        finish()
        return
      }
      frameRef.current = requestAnimationFrame(applyRestoration)
    }

    // Lazy routes, fonts and image dimensions can increase document height after the
    // first paint. Re-apply until the target offset is reachable and stable.
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (frameRef.current === null && !finished) {
          frameRef.current = requestAnimationFrame(applyRestoration)
        }
      })
      resizeObserver.observe(document.documentElement)
    }
    safetyTimer = window.setTimeout(finish, 2600)
    frameRef.current = requestAnimationFrame(applyRestoration)

    return () => {
      finish()
    }
  }, [location.key, location.pathname, location.search, location.hash, navigationType])

  return null
}
