import { useEffect, useRef, useState, useCallback } from 'react'
import type { CSSProperties } from 'react'

export const DIRECTIONS = [
  'up-left',
  'up',
  'up-right',
  'left',
  'center',
  'right',
  'down-left',
  'down',
  'down-right',
] as const

/** 9 Sprite reactions from the 3x3 chef-reactions.webp atlas */
export const SPRITE_REACTIONS = [
  'blink',
  'heart',
  'sparkle',
  'surprised',
  'wink',
  'bashful',
  'sleepy',
  'dizzy',
  'delighted',
] as const

/** 3 Animated & interactive gesture reactions */
export const NEW_REACTIONS = [
  'hi',
  'thinking',
  'speaking',
] as const

/** Complete roster of all 12 reactions */
export const ALL_REACTIONS = [
  ...SPRITE_REACTIONS,
  ...NEW_REACTIONS,
] as const

export type Direction = (typeof DIRECTIONS)[number]
export type SpriteReaction = (typeof SPRITE_REACTIONS)[number]
export type NewReaction = (typeof NEW_REACTIONS)[number]
export type MascotReaction = (typeof ALL_REACTIONS)[number]

// Clockwise from the right, matching atan2 with y pointing down.
const CLOCKWISE: Direction[] = [
  'right',
  'down-right',
  'down',
  'down-left',
  'left',
  'up-left',
  'up',
  'up-right',
]
const SECTOR = (Math.PI * 2) / CLOCKWISE.length
const HYSTERESIS = 0.12
const DEAD_ZONE = 70

const SQUASH_MS = 420
const DIZZY_AFTER = 4
const DIZZY_WINDOW = 1600
const DIZZY_END = 1400

const SQUASH: Keyframe[] = [
  { transform: 'scale(1, 1)', easing: 'ease-in' },
  { transform: 'scale(1.10, 0.86)', offset: 0.18, easing: 'ease-out' },
  { transform: 'scale(0.95, 1.08)', offset: 0.45, easing: 'ease-in-out' },
  { transform: 'scale(1.03, 0.97)', offset: 0.72, easing: 'ease-in-out' },
  { transform: 'scale(1, 1)' },
]

// background-size 300% makes each cell a clean 0/50/100% step on both axes.
function cell(index: number): CSSProperties {
  return { backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%` }
}

function wrap(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle))
}

const layer: CSSProperties = {
  position: 'absolute',
  inset: 0,
  backgroundSize: '300% 300%',
  backgroundRepeat: 'no-repeat',
}

export type MascotReactionEventDetail = {
  reaction: MascotReaction
  duration?: number
  text?: string
}

export type MascotProps = {
  /** The 3x3 sheet of head directions. A served path, or an imported image. */
  directions: string
  /** The 3x3 sheet of expressions. */
  reactions: string
  size?: number
  className?: string
  /** What a screen reader calls it. */
  label?: string
  /** Controlled reaction mode from code */
  activeReaction?: MascotReaction | null
  /** Custom text to display in speech/thought bubbles */
  customText?: string
  /** Default duration in ms for tap reactions (default 2200ms) */
  defaultDuration?: number
  /** Callback fired whenever the reaction changes or resets to null */
  onReactionChange?: (reaction: MascotReaction | null) => void
}

export function Mascot(props: MascotProps) {
  const {
    directions,
    reactions,
    size = 140,
    className,
    label = 'mascot',
    activeReaction: controlledReaction,
    customText: controlledText,
    defaultDuration = 2200,
    onReactionChange,
  } = props

  const buttonRef = useRef<HTMLButtonElement>(null)
  const squashRef = useRef<HTMLSpanElement>(null)
  const timersRef = useRef<number[]>([])
  const boopsRef = useRef({ count: 0, at: 0, cycleIndex: 0 })

  const [direction, setDirection] = useState<Direction>('center')
  const [internalReaction, setInternalReaction] = useState<MascotReaction | null>(null)
  const [bubbleText, setBubbleText] = useState<string | null>(null)

  // Use controlled reaction if provided, otherwise internal reaction
  const currentReaction = controlledReaction !== undefined ? controlledReaction : internalReaction
  const effectiveText = controlledText ?? bubbleText

  const notifyReactionChange = useCallback(
    (next: MascotReaction | null) => {
      onReactionChange?.(next)
    },
    [onReactionChange]
  )

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach(window.clearTimeout)
    timersRef.current = []
  }, [])

  const triggerReaction = useCallback(
    (targetReaction: MascotReaction, durationMs: number = defaultDuration, text?: string) => {
      clearAllTimers()
      setInternalReaction(targetReaction)
      setBubbleText(text ?? null)
      notifyReactionChange(targetReaction)

      // Spring squash feedback
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        squashRef.current?.animate(SQUASH, { duration: SQUASH_MS, easing: 'linear' })
      }

      // Automatically reset if duration is finite
      if (durationMs > 0 && durationMs < 999999) {
        const timer = window.setTimeout(() => {
          setInternalReaction(null)
          setBubbleText(null)
          notifyReactionChange(null)
        }, durationMs)
        timersRef.current.push(timer)
      }
    },
    [clearAllTimers, defaultDuration, notifyReactionChange]
  )

  // Listen for dynamic code events: window.dispatchEvent(new CustomEvent('mascot:react', { detail: { reaction: 'thinking' } }))
  useEffect(() => {
    const handleReset = () => {
      clearAllTimers()
      setInternalReaction(null)
      setBubbleText(null)
      notifyReactionChange(null)
    }

    const handleCustomReaction = (e: Event) => {
      const customEvent = e as CustomEvent<MascotReactionEventDetail>
      if (!customEvent.detail || !customEvent.detail.reaction) {
        handleReset()
        return
      }
      const { reaction, duration, text } = customEvent.detail
      triggerReaction(reaction, duration ?? defaultDuration, text)
    }

    window.addEventListener('mascot:react', handleCustomReaction)
    window.addEventListener('mascot:reaction', handleCustomReaction)
    window.addEventListener('mascot:reset', handleReset)

    return () => {
      window.removeEventListener('mascot:react', handleCustomReaction)
      window.removeEventListener('mascot:reaction', handleCustomReaction)
      window.removeEventListener('mascot:reset', handleReset)
    }
  }, [triggerReaction, defaultDuration, clearAllTimers, notifyReactionChange])

  // Direction Tracking: Fine mouse pointer on desktop AND Touch tracking on mobile
  useEffect(() => {
    let sector = -1
    let pointer: { x: number; y: number } | null = null

    const aimAtPoint = (px: number, py: number, isTouch = false) => {
      const button = buttonRef.current
      if (!button) return

      const box = button.getBoundingClientRect()
      const dx = px - (box.left + box.width / 2)
      const dy = py - (box.top + box.height / 2)

      // On mobile touch, smaller dead zone so taps anywhere face that direction immediately
      const deadRadius = isTouch ? 25 : DEAD_ZONE
      if (Math.hypot(dx, dy) < deadRadius) {
        sector = -1
        setDirection('center')
        return
      }

      const angle = Math.atan2(dy, dx)
      if (!isTouch && sector !== -1 && Math.abs(wrap(angle - sector * SECTOR)) < SECTOR / 2 + HYSTERESIS) {
        return
      }

      sector = (Math.round(angle / SECTOR) + CLOCKWISE.length) % CLOCKWISE.length
      setDirection(CLOCKWISE[sector])
    }

    // 1. Fine mouse pointer tracking (desktop)
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        pointer = { x: event.clientX, y: event.clientY }
        aimAtPoint(event.clientX, event.clientY, false)
      }
    }

    // 2. Mobile Touch tracking: follows touch/drag, and STAYS looking at touched location after release
    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) {
        aimAtPoint(touch.clientX, touch.clientY, true)
      }
    }

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) {
        aimAtPoint(touch.clientX, touch.clientY, true)
      }
    }

    // Also support pointerdown / pointermove for touch pointers
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        aimAtPoint(event.clientX, event.clientY, true)
      }
    }

    const onScroll = () => {
      if (pointer) {
        aimAtPoint(pointer.x, pointer.y, false)
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    return () => {
      clearAllTimers()
    }
  }, [clearAllTimers])

  // Tapping / Clicking on the chef mascot cycles through all 12 reactions
  const boop = () => {
    clearAllTimers()

    const now = Date.now()
    const boops = boopsRef.current

    // Check for rapid dizziness clicks (4+ fast clicks within DIZZY_WINDOW)
    boops.count = now - boops.at < DIZZY_WINDOW ? boops.count + 1 : 1
    boops.at = now

    if (boops.count >= DIZZY_AFTER) {
      boops.count = 0
      triggerReaction('dizzy', DIZZY_END)
      return
    }

    // Sequentially cycle through all 12 reactions on click
    const nextReaction = ALL_REACTIONS[boops.cycleIndex % ALL_REACTIONS.length]
    boops.cycleIndex = (boops.cycleIndex + 1) % ALL_REACTIONS.length

    // Gesture reactions stay slightly longer so animations play smoothly
    const reactionDuration =
      nextReaction === 'hi' || nextReaction === 'thinking' || nextReaction === 'speaking'
        ? 2800
        : defaultDuration

    triggerReaction(nextReaction, reactionDuration)
  }

  // Determine sprite cell index for the reaction layer
  const isSpriteReaction = (r: MascotReaction | null): r is SpriteReaction => {
    return r !== null && (SPRITE_REACTIONS as readonly string[]).includes(r)
  }

  let spriteCellIndex = 0 // default 'blink'
  if (isSpriteReaction(currentReaction)) {
    spriteCellIndex = SPRITE_REACTIONS.indexOf(currentReaction)
  } else if (currentReaction === 'hi' || currentReaction === 'speaking') {
    // Joyful face base for greeting and speaking
    spriteCellIndex = SPRITE_REACTIONS.indexOf('delighted') // index 8
  } else if (currentReaction === 'thinking') {
    // Thoughtful contemplative closed eyes (like frame 30 of Noto thinking face)
    spriteCellIndex = SPRITE_REACTIONS.indexOf('blink') // index 0
  }

  // Direction sprite index
  const directionIndex = DIRECTIONS.indexOf(direction)

  return (
    <>
      {/* Scoped CSS Keyframe animations */}
      <style>{`
        @keyframes mascot-wave-palm {
          0% { transform: rotate(-8deg) translateY(0); }
          50% { transform: rotate(18deg) translateY(-2px); }
          100% { transform: rotate(-8deg) translateY(0); }
        }
        @keyframes mascot-think-pulse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-2px) rotate(-1.5deg); }
        }
        @keyframes mascot-mouth-anim {
          0% { transform: scaleY(0.3) scaleX(0.85); }
          25% { transform: scaleY(1.1) scaleX(1.05); }
          50% { transform: scaleY(0.55) scaleX(0.95); }
          75% { transform: scaleY(1.2) scaleX(1.1); }
          100% { transform: scaleY(0.3) scaleX(0.85); }
        }
        @keyframes mascot-pop-anim {
          0% { transform: translateX(-50%) translateY(8px) scale(0.8); opacity: 0; }
          100% { transform: translateX(-50%) translateY(0) scale(1); opacity: 1; }
        }
        @keyframes mascot-dot-pulse {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.5; }
          40% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes mascot-bar-pulse {
          0% { height: 3px; }
          100% { height: 13px; }
        }
      `}</style>

      <button
        ref={buttonRef}
        type="button"
        onClick={boop}
        aria-label={`Boop the ${label}`}
        className={className}
        style={{
          position: 'relative',
          display: 'block',
          flexShrink: 0,
          width: size,
          height: size,
          padding: 0,
          border: 0,
          background: 'transparent',
          appearance: 'none',
          cursor: 'pointer',
          userSelect: 'none',
          touchAction: 'manipulation',
        }}
      >
        <span
          ref={squashRef}
          style={{
            position: 'relative',
            display: 'block',
            width: '100%',
            height: '100%',
            transformOrigin: '50% 78%',
          }}
        >
          {/* Layer 1: Direction Tracking (when no reaction is active) */}
          <span
            style={{
              ...layer,
              backgroundImage: `url(${directions})`,
              ...cell(directionIndex),
              opacity: currentReaction ? 0 : 1,
              transition: 'opacity 0.15s ease',
            }}
          />

          {/* Layer 2: 9 Base Reactions Sprite Layer */}
          <span
            style={{
              ...layer,
              backgroundImage: `url(${reactions})`,
              ...cell(spriteCellIndex),
              opacity: currentReaction ? 1 : 0,
              transition: 'opacity 0.15s ease',
            }}
          />

          {/* --- REACTION: "hi" (Waving Cartoon Palm matching reference emoji + "Hi!" Speech Bubble) --- */}
          {currentReaction === 'hi' && (
            <>
              {/* Waving Palm beside the right cheek/ear (no separate forearm) */}
              <div
                style={{
                  position: 'absolute',
                  top: '24%',
                  right: '-1%',
                  width: '32%',
                  height: '32%',
                  transformOrigin: '30% 85%',
                  animation: 'mascot-wave-palm 0.65s ease-in-out infinite',
                  pointerEvents: 'none',
                  zIndex: 15,
                }}
              >
                <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                  <defs>
                    <linearGradient id="hiPalmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FDE8D8" />
                      <stop offset="60%" stopColor="#F5C5A3" />
                      <stop offset="100%" stopColor="#E8AF8A" />
                    </linearGradient>
                  </defs>
                  {/* 4-Fingered Cartoon Palm matching reference emoji */}
                  <path
                    d="M 44 80 
                       C 28 80 18 70 17 56 
                       C 16 44 11 30 18 24 
                       C 24 18 31 23 33 34 
                       C 34 23 41 8 50 8 
                       C 58 8 62 16 60 27 
                       C 66 18 77 21 84 27 
                       C 90 32 89 42 77 49 
                       C 87 53 89 64 85 71 
                       C 80 80 67 82 54 79 
                       Z"
                    fill="url(#hiPalmGrad)"
                    stroke="#1A1A1A"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  {/* Thumb fold / palm muscle crease */}
                  <path
                    d="M 33 38 C 37 48 38 60 46 68"
                    fill="none"
                    stroke="#DEA27D"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Finger joint accents */}
                  <path d="M 47 24 C 51 23 54 25 55 26" fill="none" stroke="#DEA27D" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 68 36 C 72 37 75 39 77 41" fill="none" stroke="#DEA27D" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Floating "Hi!" Speech Bubble above chef hat */}
              <div
                style={{
                  position: 'absolute',
                  top: size > 100 ? '-30px' : '-22px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 30,
                  pointerEvents: 'none',
                  animation: 'mascot-pop-anim 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    background: '#FFFFFF',
                    border: '2px solid #1A1A1A',
                    borderRadius: '9999px',
                    padding: size > 100 ? '4px 12px' : '2px 8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                    fontWeight: 700,
                    fontSize: size > 100 ? '12px' : '10px',
                    color: '#1A1A1A',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <span>{effectiveText || 'Hi!'}</span>
                  <span style={{ fontSize: size > 100 ? '14px' : '11px' }}>👋</span>
                  {/* Bubble Pointer Tail */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-5px',
                      left: '50%',
                      transform: 'translateX(-50%) rotate(45deg)',
                      width: '8px',
                      height: '8px',
                      background: '#FFFFFF',
                      borderRight: '2px solid #1A1A1A',
                      borderBottom: '2px solid #1A1A1A',
                    }}
                  />
                </div>
              </div>
            </>
          )}

          {/* --- REACTION: "thinking" (Noto Thinking Palm under chin + Loading Thought Bubble) --- */}
          {currentReaction === 'thinking' && (
            <>
              {/* Palm placed resting snugly under the chin supporting the face */}
              <div
                style={{
                  position: 'absolute',
                  top: '60%',
                  left: '36%',
                  width: '32%',
                  height: '32%',
                  transformOrigin: '50% 90%',
                  animation: 'mascot-think-pulse 1.3s ease-in-out infinite',
                  pointerEvents: 'none',
                  zIndex: 15,
                }}
              >
                <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                  <defs>
                    <linearGradient id="thinkPalmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#FDE8D8" />
                      <stop offset="60%" stop-color="#F5C5A3" />
                      <stop offset="100%" stop-color="#E8AF8A" />
                    </linearGradient>
                  </defs>
                  {/* Thumb along jawline (left side) */}
                  <path
                    d="M 28 66 
                       C 20 62 14 50 16 34 
                       C 17 22 26 18 32 24 
                       C 37 29 36 40 37 50
                       Z"
                    fill="url(#thinkPalmGrad)"
                    stroke="#1A1A1A"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  {/* Index finger extended under chin + curled fist below */}
                  <path
                    d="M 34 46 
                       C 42 42 56 36 74 34 
                       C 84 33 90 40 86 48 
                       C 81 54 70 56 60 56 
                       C 68 57 74 62 72 68 
                       C 70 74 62 76 54 75 
                       C 60 76 64 82 60 88 
                       C 55 93 45 93 38 88 
                       C 30 83 26 74 28 64 
                       Z"
                    fill="url(#thinkPalmGrad)"
                    stroke="#1A1A1A"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  {/* Finger creases */}
                  <path d="M 52 56 C 58 64 68 64 72 67" fill="none" stroke="#DEA27D" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 46 74 C 52 80 60 81 60 87" fill="none" stroke="#DEA27D" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Knuckle highlight */}
                  <path d="M 40 44 C 50 40 65 37 78 37" fill="none" stroke="#FDE8D8" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Thought cloud bubble with 3 animated loading dots */}
              <div
                style={{
                  position: 'absolute',
                  top: size > 100 ? '-42px' : '-32px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 30,
                  pointerEvents: 'none',
                  animation: 'mascot-pop-anim 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '2px solid #1A1A1A',
                    borderRadius: '20px',
                    padding: effectiveText ? '4px 10px' : size > 100 ? '7px 14px' : '5px 10px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  {effectiveText ? (
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: size > 100 ? '11px' : '9px',
                        color: '#1A1A1A',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {effectiveText}
                    </span>
                  ) : (
                    <>
                      <span
                        style={{
                          width: size > 100 ? '6px' : '4px',
                          height: size > 100 ? '6px' : '4px',
                          borderRadius: '50%',
                          background: '#015de4',
                          display: 'inline-block',
                          animation: 'mascot-dot-pulse 1s infinite ease-in-out',
                          animationDelay: '0ms',
                        }}
                      />
                      <span
                        style={{
                          width: size > 100 ? '6px' : '4px',
                          height: size > 100 ? '6px' : '4px',
                          borderRadius: '50%',
                          background: '#015de4',
                          display: 'inline-block',
                          animation: 'mascot-dot-pulse 1s infinite ease-in-out',
                          animationDelay: '200ms',
                        }}
                      />
                      <span
                        style={{
                          width: size > 100 ? '6px' : '4px',
                          height: size > 100 ? '6px' : '4px',
                          borderRadius: '50%',
                          background: '#015de4',
                          display: 'inline-block',
                          animation: 'mascot-dot-pulse 1s infinite ease-in-out',
                          animationDelay: '400ms',
                        }}
                      />
                    </>
                  )}
                </div>
                {/* Connecting thought bubbles down to head */}
                <div
                  style={{
                    width: size > 100 ? '8px' : '6px',
                    height: size > 100 ? '8px' : '6px',
                    background: '#FFFFFF',
                    border: '2px solid #1A1A1A',
                    borderRadius: '50%',
                    marginTop: '2px',
                    transform: 'translateX(-4px)',
                  }}
                />
                <div
                  style={{
                    width: size > 100 ? '5px' : '4px',
                    height: size > 100 ? '5px' : '4px',
                    background: '#FFFFFF',
                    border: '1.5px solid #1A1A1A',
                    borderRadius: '50%',
                    marginTop: '1px',
                    transform: 'translateX(-7px)',
                  }}
                />
              </div>
            </>
          )}

          {/* --- REACTION: "speaking" (Lip Syncing Mouth + Speech Wave Bubble) --- */}
          {currentReaction === 'speaking' && (
            <>
              {/* Lip-syncing animated mouth directly below the mustache */}
              <div
                style={{
                  position: 'absolute',
                  top: '59.5%',
                  left: '44%',
                  width: '12%',
                  height: '8%',
                  pointerEvents: 'none',
                  zIndex: 15,
                }}
              >
                <svg
                  viewBox="0 0 40 25"
                  style={{
                    width: '100%',
                    height: '100%',
                    animation: 'mascot-mouth-anim 0.6s infinite ease-in-out',
                    transformOrigin: '50% 20%',
                    overflow: 'visible',
                  }}
                >
                  {/* Outer mouth cavity */}
                  <ellipse cx="20" cy="12" rx="16" ry="10" fill="#6A0C0C" stroke="#1A1A1A" strokeWidth="2.5" />
                  {/* Tongue */}
                  <path d="M10 16 C12 11 28 11 30 16 C28 21 12 21 10 16 Z" fill="#F472B6" />
                  {/* White upper teeth */}
                  <path d="M11 6 Q20 10 29 6 Q20 4 11 6 Z" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Speech bubble with soundwave bars or custom speech text */}
              <div
                style={{
                  position: 'absolute',
                  top: size > 100 ? '-32px' : '-24px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 30,
                  pointerEvents: 'none',
                  animation: 'mascot-pop-anim 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    background: '#FFFFFF',
                    border: '2px solid #1A1A1A',
                    borderRadius: '9999px',
                    padding: size > 100 ? '4px 12px' : '2px 8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                    fontWeight: 700,
                    fontSize: size > 100 ? '11px' : '9px',
                    color: '#1A1A1A',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  {effectiveText ? (
                    <span>{effectiveText}</span>
                  ) : (
                    <>
                      <span style={{ fontSize: size > 100 ? '13px' : '11px' }}>💬</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', height: '14px' }}>
                        <span
                          style={{
                            width: '2.5px',
                            background: '#015de4',
                            borderRadius: '2px',
                            animation: 'mascot-bar-pulse 0.5s ease-in-out infinite alternate',
                            animationDelay: '0ms',
                          }}
                        />
                        <span
                          style={{
                            width: '2.5px',
                            background: '#015de4',
                            borderRadius: '2px',
                            animation: 'mascot-bar-pulse 0.7s ease-in-out infinite alternate',
                            animationDelay: '140ms',
                          }}
                        />
                        <span
                          style={{
                            width: '2.5px',
                            background: '#015de4',
                            borderRadius: '2px',
                            animation: 'mascot-bar-pulse 0.4s ease-in-out infinite alternate',
                            animationDelay: '280ms',
                          }}
                        />
                        <span
                          style={{
                            width: '2.5px',
                            background: '#015de4',
                            borderRadius: '2px',
                            animation: 'mascot-bar-pulse 0.65s ease-in-out infinite alternate',
                            animationDelay: '420ms',
                          }}
                        />
                      </div>
                    </>
                  )}
                  {/* Bubble Pointer Tail */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-5px',
                      left: '50%',
                      transform: 'translateX(-50%) rotate(45deg)',
                      width: '8px',
                      height: '8px',
                      background: '#FFFFFF',
                      borderRight: '2px solid #1A1A1A',
                      borderBottom: '2px solid #1A1A1A',
                    }}
                  />
                </div>
              </div>
            </>
          )}
        </span>
      </button>
    </>
  )
}
