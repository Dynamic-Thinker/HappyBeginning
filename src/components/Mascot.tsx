import { useState, useEffect, useRef } from 'react'
import {
  Mascot,
  ALL_REACTIONS,
  SPRITE_REACTIONS,
  NEW_REACTIONS,
  type MascotReaction,
  type SpriteReaction,
  type NewReaction,
} from './page-mascot'

export { ALL_REACTIONS, SPRITE_REACTIONS, NEW_REACTIONS }
export type { MascotReaction, SpriteReaction, NewReaction }

/**
 * Trigger any of the 12 mascot reactions dynamically with code from anywhere in the app.
 *
 * @param reaction One of the 12 reactions:
 *  - 9 Sprite reactions: 'blink' | 'heart' | 'sparkle' | 'surprised' | 'wink' | 'bashful' | 'sleepy' | 'dizzy' | 'delighted'
 *  - 3 Animated gesture reactions: 'hi' | 'thinking' | 'speaking'
 * @param options Optional duration in ms (default 2600ms) and custom speech/thought bubble text
 *
 * @example
 * triggerMascotReaction('hi', { text: 'Welcome to Happy Beginning!' })
 * triggerMascotReaction('thinking', { text: 'Baking your waffle...' })
 * triggerMascotReaction('speaking', { text: 'Ready for order!' })
 * triggerMascotReaction('delighted', { duration: 2000 })
 */
export function triggerMascotReaction(
  reaction: MascotReaction,
  options?: { duration?: number; text?: string }
): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('mascot:react', {
        detail: {
          reaction,
          duration: options?.duration ?? 2600,
          text: options?.text,
        },
      })
    )
  }
}

/**
 * Set a mascot reaction that stays active until cleared or changed.
 */
export function setMascotReaction(
  reaction: MascotReaction | null,
  options?: { text?: string }
): void {
  if (typeof window !== 'undefined') {
    if (!reaction) {
      window.dispatchEvent(new CustomEvent('mascot:reset'))
      return
    }
    window.dispatchEvent(
      new CustomEvent('mascot:react', {
        detail: {
          reaction,
          duration: 999999,
          text: options?.text,
        },
      })
    )
  }
}

/**
 * Clear any active mascot reaction and return to cursor-tracking mode immediately.
 */
export function clearMascotReaction(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('mascot:reset'))
  }
}

/**
 * Hook to dynamically trigger or set reactions from any React component.
 */
export function useMascot() {
  return {
    trigger: triggerMascotReaction,
    set: setMascotReaction,
    clear: clearMascotReaction,
    reactions: ALL_REACTIONS,
  }
}

// Attach to window for convenient browser console and script testing
if (typeof window !== 'undefined') {
  const win = window as unknown as {
    triggerMascotReaction: typeof triggerMascotReaction
    setMascotReaction: typeof setMascotReaction
    clearMascotReaction: typeof clearMascotReaction
    __mascot: {
      trigger: typeof triggerMascotReaction
      set: typeof setMascotReaction
      clear: typeof clearMascotReaction
      reactions: typeof ALL_REACTIONS
    }
  }
  win.triggerMascotReaction = triggerMascotReaction
  win.setMascotReaction = setMascotReaction
  win.clearMascotReaction = clearMascotReaction
  win.__mascot = {
    trigger: triggerMascotReaction,
    set: setMascotReaction,
    clear: clearMascotReaction,
    reactions: ALL_REACTIONS,
  }
}

export default function MascotWidget() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  )

  useEffect(() => {
    let currentMode: 'normal' | 'turntable' = 'normal'
    let currentX = 0
    let currentY = 0
    let currentScale = 1
    let flightStartX = 0
    let flightStartY = 0
    let flightStartScale = 1
    let flightStartTime = 0
    let isFlying = false
    let hasTriggeredHi = false
    let isInitialized = false
    let rafId: number | null = null

    const getBaseSize = (mobile: boolean) => (mobile ? 84 : 140)

    const getRestingPos = (mobile: boolean, baseSize: number) => {
      const footer = document.getElementById('site-footer')
      const defaultMargin = mobile ? 8 : 24
      let bottom = defaultMargin

      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        const vh = window.innerHeight
        if (footerRect.top < vh && footerRect.bottom > 0 && window.scrollY > 150) {
          const overlap = vh - footerRect.top
          bottom = Math.max(defaultMargin, overlap + (mobile ? 8 : 20))
        }
      }

      const x = window.innerWidth - (defaultMargin + baseSize / 2)
      const y = window.innerHeight - (bottom + baseSize / 2)
      return { x, y, scale: 1 }
    }

    const getTurntablePos = (mobile: boolean) => {
      const el = document.getElementById('bestseller-turntable-center')
      if (!el) return null
      const rect = el.getBoundingClientRect()
      // Slightly scale down on turntable to sit proportionately within 3D pedestal
      const targetScale = mobile ? 0.94 : 0.88
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        scale: targetScale,
      }
    }

    const checkZone = () => {
      const el = document.getElementById('bestseller-turntable-center')
      const bestsellersSec = document.getElementById('bestsellers')
      if (!el || !bestsellersSec) return false
      const secRect = bestsellersSec.getBoundingClientRect()
      const vh = window.innerHeight

      // Active zone: Bestseller section is currently in view and occupies the screen center
      const secInView = secRect.top < vh * 0.65 && secRect.bottom > vh * 0.25
      const elRect = el.getBoundingClientRect()
      const elInView = elRect.top >= -80 && elRect.top <= vh + 80
      return secInView && elInView
    }

    const tick = () => {
      const mobile = window.innerWidth < 640
      const baseSize = getBaseSize(mobile)
      const resting = getRestingPos(mobile, baseSize)
      const turntable = getTurntablePos(mobile)

      if (!isInitialized) {
        currentX = resting.x
        currentY = resting.y
        currentScale = 1
        isInitialized = true
      }

      const inZone = checkZone()
      const nextMode: 'normal' | 'turntable' = inZone && turntable ? 'turntable' : 'normal'

      if (nextMode !== currentMode) {
        currentMode = nextMode
        flightStartX = currentX
        flightStartY = currentY
        flightStartScale = currentScale
        flightStartTime = performance.now()
        isFlying = true

        if (currentMode === 'turntable') {
          hasTriggeredHi = false
        } else {
          // Returning to normal resting corner: clear any active reaction back to cursor tracking
          clearMascotReaction()
          hasTriggeredHi = false
        }
      }

      const target = currentMode === 'turntable' && turntable ? turntable : resting
      const duration = currentMode === 'turntable' ? 700 : 620

      if (isFlying) {
        const now = performance.now()
        const elapsed = now - flightStartTime
        const progress = Math.min(elapsed / duration, 1)
        // Cubic ease-out curve for smooth deceleration
        const ease = 1 - Math.pow(1 - progress, 3)

        currentX = flightStartX + (target.x - flightStartX) * ease
        currentY = flightStartY + (target.y - flightStartY) * ease
        currentScale = flightStartScale + (target.scale - flightStartScale) * ease

        // Brief 'hi' greeting as mascot settles on center of the turntable, then stays normal & follows mouse
        if (currentMode === 'turntable' && progress >= 0.72 && !hasTriggeredHi) {
          hasTriggeredHi = true
          triggerMascotReaction('hi', { duration: 1200 })
        }

        if (progress >= 1) {
          isFlying = false
        }
      } else {
        // Docked: track target smoothly
        currentX = target.x
        currentY = target.y
        currentScale = target.scale
      }

      if (containerRef.current) {
        const translateX = currentX - baseSize / 2
        const translateY = currentY - baseSize / 2
        containerRef.current.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${currentScale})`
        containerRef.current.style.zIndex = currentMode === 'turntable' ? '55' : '40'
      }

      rafId = requestAnimationFrame(tick)
    }

    const handleResize = () => {
      setIsMobile(window.innerWidth < 640)
    }

    window.addEventListener('resize', handleResize, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (rafId) cancelAnimationFrame(rafId)
      clearMascotReaction()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 pointer-events-auto touch-manipulation select-none will-change-transform"
      style={{
        transform: 'translate3d(-9999px, -9999px, 0)',
        zIndex: 40,
      }}
    >
      <Mascot
        directions="/mascots/chef-directions.webp"
        reactions="/mascots/chef-reactions.webp"
        size={isMobile ? 84 : 140}
        label="Happy Beginning chef mascot"
      />
    </div>
  )
}
