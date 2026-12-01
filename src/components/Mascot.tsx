import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  WebsiteBot,
  triggerMascotReaction,
  ALL_REACTIONS,
  SPRITE_REACTIONS,
  NEW_REACTIONS,
  type MascotReaction,
  type SpriteReaction,
  type NewReaction,
  type BotThemeConfig,
} from '../lib/website-bot'
// @ts-ignore - CSS modules are handled by the bundler
import '../lib/website-bot/styles.css'
import knowledge from '../data/happy-beginning-chatbot-qa.json'

export { ALL_REACTIONS, SPRITE_REACTIONS, NEW_REACTIONS }
export type { MascotReaction, SpriteReaction, NewReaction }

/**
 * Trigger any of the 12 mascot reactions dynamically with code from anywhere in the app.
 */
export { triggerMascotReaction }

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

// Choco theme matching Happy Beginning's brand guidelines
const chocoTheme: BotThemeConfig = {
  primaryColor: '#015de4',
  primaryTextColor: '#ffffff',
  backgroundColor: '#FFFDF9',
  textColor: '#3E2F2C',
  headerBackground: 'linear-gradient(135deg, #015de4 0%, #0047ba 100%)',
  headerTextColor: '#ffffff',
  headerTitle: 'Choco',
  headerSubtitle: 'Dessert Guide 🍰',
  headerAvatar: '👨‍🍳',
  userBubbleBackground: '#015de4',
  userBubbleTextColor: '#ffffff',
  botBubbleBackground: '#FFF8EE',
  botBubbleTextColor: '#241411',
  inputBackground: '#ffffff',
  inputTextColor: '#241411',
  inputBorderColor: 'rgba(1, 93, 228, 0.22)',
  inputPlaceholderColor: '#8a7a77',
  sendButtonBackground: '#015de4',
  sendButtonTextColor: '#ffffff',
  borderRadius: 20,
  fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif',
  boxShadow: '0 20px 48px -8px rgba(30, 16, 13, 0.22), 0 8px 20px -4px rgba(1, 93, 228, 0.15)',
  desktopWidth: 320,
  desktopHeight: 440,
  mobileWidth: 'min(310px, calc(100vw - 16px))',
  mobileHeight: 'min(360px, 48vh)',
  desktopBottom: 24,
  mobileBottom: 8,
  zIndex: 9999,
}

export default function MascotWidget() {
  const navigate = useNavigate()
  const widgetRootRef = useRef<HTMLDivElement>(null)

  const handleNavigate = (targetPath: string) => {
    if (targetPath.startsWith('/#')) {
      const hash = targetPath.slice(2)
      if (window.location.pathname === '/') {
        const el = document.getElementById(hash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
          return
        }
      }
      navigate(targetPath)
      window.setTimeout(() => {
        const el = document.getElementById(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 350)
      return
    }
    navigate(targetPath)
  }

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
    let hasTriggeredDizzy = false
    let hasTriggeredHeroHi = false
    let isInitialized = false
    let rafId: number | null = null

    const getBaseSize = (mobile: boolean) => (mobile ? 84 : 140)

    // Use the visible viewport's lower edge for fixed mascot placement.
    // On mobile, browser chrome expanding/collapsing changes visualViewport.height
    // while the layout viewport can remain unchanged. offsetTop keeps the value
    // in the same document coordinate space used by the mascot transform.
    const getViewportHeight = () => {
      const visualViewport = window.visualViewport
      if (visualViewport) {
        return visualViewport.offsetTop + visualViewport.height
      }
      return window.innerHeight
    }

    const getRestingPos = (mobile: boolean, baseSize: number) => {
      const footer = document.getElementById('site-footer')
      const defaultMargin = mobile ? 8 : 24
      let bottom = defaultMargin

      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        const vh = getViewportHeight()
        if (footerRect.top < vh && footerRect.bottom > 0 && window.scrollY > 150) {
          const overlap = vh - footerRect.top
          bottom = Math.max(defaultMargin, overlap + (mobile ? 8 : 20))
        }
      }

      const viewportWidth = window.visualViewport?.width ?? document.documentElement.clientWidth
      const x = viewportWidth - (defaultMargin + baseSize / 2)
      const y = getViewportHeight() - (bottom + baseSize / 2)
      return { x, y, scale: 1, bottom }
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
      const vh = getViewportHeight()

      // Find the site navigation/header so the mascot never flies behind or above it.
      const header = document.querySelector('header, [role="banner"]') as HTMLElement | null
      const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0

      // Active zone: Bestseller section is in view and the mascot's full body
      // can remain below the navigation bar with a small safety gap.
      const secInView = secRect.top < vh * 0.65 && secRect.bottom > vh * 0.25
      const elRect = el.getBoundingClientRect()
      const mascotHalfHeight = getBaseSize(window.innerWidth < 640) * 0.47
      const clearsHeader = elRect.top - mascotHalfHeight >= headerBottom + 8
      const elInView = elRect.top >= -80 && elRect.top <= vh + 80
      return secInView && elInView && clearsHeader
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
          hasTriggeredDizzy = false
          hasTriggeredHeroHi = false
        } else {
          // Returning to normal resting corner: clear any active reaction back to cursor tracking
          clearMascotReaction()
          hasTriggeredDizzy = false
          hasTriggeredHeroHi = false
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

        // Invite visitors to spin the platter when the mascot reaches the turntable.
        if (currentMode === 'turntable' && progress >= 0.85 && !hasTriggeredDizzy) {
          hasTriggeredDizzy = true
          triggerMascotReaction('speaking', {
            duration: 3200,
            text: 'Give the platter a spin!',
          })
        }

        if (progress >= 1) {
          isFlying = false
        }
      } else {
        // Follow the measured turntable center directly. The previous mobile
        // interpolation lagged behind fast scroll updates and caused visible
        // oscillation. Direct per-frame tracking stays locked to the pedestal.
        currentX = target.x
        currentY = target.y
        currentScale = target.scale
      }

      // Check if Hero Section is reached
      const heroEl = document.getElementById('hero')
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect()
        const vh = getViewportHeight()
        const inHero = heroRect.top < vh * 0.6 && heroRect.bottom > 150 && window.scrollY < 350
        if (inHero && currentMode === 'normal') {
          if (!hasTriggeredHeroHi) {
            hasTriggeredHeroHi = true
            triggerMascotReaction('hi', { duration: 2400 })
          }
        } else if (window.scrollY > 350 || heroRect.bottom <= 100 || currentMode === 'turntable') {
          hasTriggeredHeroHi = false
        }
      } else {
        hasTriggeredHeroHi = false
      }

      // Update mascot anchor element position
      const anchorEl = (widgetRootRef.current?.querySelector('.wb-trigger-anchor') ??
        document.querySelector('.happy-beginning-bot .wb-trigger-anchor')) as HTMLElement | null

      if (anchorEl) {
        const translateX = currentX - baseSize / 2
        const translateY = currentY - baseSize / 2
        anchorEl.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${currentScale})`
        anchorEl.style.zIndex = currentMode === 'turntable' ? '55' : '40'
      }

      // Dynamically adjust chat box clearance above the mascot (especially when resting position rises above the footer)
      const rootContainer = (widgetRootRef.current?.querySelector('.wb-root-container') ??
        document.querySelector('.happy-beginning-bot.wb-root-container')) as HTMLElement | null

      if (rootContainer) {
        const chatBottomDesktop = resting.bottom + baseSize + 14
        const chatBottomMobile = resting.bottom + baseSize + 10
        rootContainer.style.setProperty('--wb-chat-bottom-desktop', `${chatBottomDesktop}px`)
        rootContainer.style.setProperty('--wb-chat-bottom-mobile', `${chatBottomMobile}px`)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      clearMascotReaction()
    }
  }, [])

  // 1-minute persistent speech bubble across overall webpage (does not reset across route navigation)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const SPOKEN_STORAGE_KEY = 'hb:mascot-last-spoken-time'
    const IDLE_PHRASES = [
      'Craving for\nbowl cakes? 🧇',
      'Try our Truffle\nBrownie Cups! 🍫',
      'Happiness in\nevery bite! ✨',
      'Ask me anything\nabout our menu! 🍰',
      'Looking for\nsomewhere to eat? 📍',
    ]

    const initialTimestamp = localStorage.getItem(SPOKEN_STORAGE_KEY)
    if (!initialTimestamp) {
      localStorage.setItem(SPOKEN_STORAGE_KEY, String(Date.now()))
    }

    const intervalId = window.setInterval(() => {
      const stored = localStorage.getItem(SPOKEN_STORAGE_KEY)
      const now = Date.now()
      const lastSpoken = stored ? parseInt(stored, 10) : now

      if (now - lastSpoken >= 60000) {
        // 1 minute has elapsed! Update storage timestamp
        localStorage.setItem(SPOKEN_STORAGE_KEY, String(now))
        // Check if chat box is currently open
        const chatPanel = document.querySelector('.wb-chat-panel')
        if (!chatPanel) {
          const phrase = IDLE_PHRASES[Math.floor(Math.random() * IDLE_PHRASES.length)]
          triggerMascotReaction('speaking', { duration: 4500, text: phrase })
        }
      }
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <div ref={widgetRootRef}>
      <WebsiteBot
        className="happy-beginning-bot"
        knowledge={knowledge}
        assistantId="Happy Beginning"
        onNavigate={handleNavigate}
        theme={chocoTheme}
        mascot={{
          enabled: true,
          directions: '/mascots/chef-directions.webp',
          reactions: '/mascots/chef-reactions.webp',
          size: 140,
          mobileSize: 84,
          label: 'Happy Beginning chef mascot',
          idleTimeoutSeconds: 0,
          idlePhrases: [
            'Craving for\nbowl cakes? 🧇',
            'Try our Truffle\nBrownie Cups! 🍫',
            'Happiness in\nevery bite! ✨',
            'Ask me anything\nabout our menu! 🍰',
            'Looking for\nsomewhere to eat? 📍',
          ],
        }}
      />
    </div>
  )
}
