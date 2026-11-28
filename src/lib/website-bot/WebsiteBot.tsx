import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Mascot } from './Mascot'
import { ChatBox } from './ChatBox'
import { createKnowledgeSearch } from './search'
import { createLocalStorageAdapter } from './storage'
import { buildThemeVariables, DEFAULT_THEME } from './theme'
import type {
  ChatAction,
  ChatKnowledge,
  ChatMessage,
  MascotReaction,
  WebsiteBotProps,
} from './types'
// @ts-ignore - CSS modules are handled by the bundler
import './styles.css'

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
const NAV_PENDING_KEY = 'website-bot:pending-open'

export function WebsiteBot({
  knowledge,
  assistantId,
  persist = true,
  storage,
  onNavigate,
  className = '',
  style,
  defaultOpen = false,
  theme,
  triggerElement,
  triggerImage,
  triggerIcon,
  triggerAriaLabel = 'Open chat assistant',
  mascot,
  footer,
}: WebsiteBotProps) {
  const knowledgeMeta: ChatKnowledge | undefined = Array.isArray(knowledge)
    ? undefined
    : (knowledge as ChatKnowledge)
  const flatDatabase = Array.isArray(knowledge) ? knowledge : []
  const welcomeEntry = flatDatabase.find((entry) => entry.id.startsWith('assistant-welcome'))
  const welcomeSuggestions =
    knowledgeMeta?.assistant?.quickSuggestions?.map((item) => item.label) ??
    welcomeEntry?.quickSuggestion ??
    ['Explore Menu', 'Find Us', 'Order Online']

  const brand =
    assistantId ??
    knowledgeMeta?.knowledgeBase?.brand ??
    knowledgeMeta?.assistant?.name ??
    'website-bot'
  const storageKey = `website-bot:${String(brand)
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')}:v1`

  const adapter = useMemo(() => storage ?? createLocalStorageAdapter(), [storage])
  const search = useMemo(() => createKnowledgeSearch(knowledge), [knowledge])

  const welcomeMessage =
    knowledgeMeta?.assistant?.welcomeMessage ??
    welcomeEntry?.answer ??
    `Hello! I am ${theme?.headerTitle ?? knowledgeMeta?.assistant?.name ?? 'your assistant'}. How can I help you today?`

  const initialMessages = (): ChatMessage[] => {
    if (typeof window !== 'undefined' && persist) {
      const saved = adapter.load(storageKey)
      if (saved?.length) return saved
    }
    return [
      {
        id: 'welcome',
        role: 'assistant',
        content: welcomeMessage,
        timestamp: Date.now(),
        suggestions: welcomeSuggestions,
      },
    ]
  }

  // Check if navigation previously marked chat as pending to open
  const shouldOpenAfterNav = () => {
    if (typeof window === 'undefined') return false
    try {
      const pending = window.sessionStorage.getItem(NAV_PENDING_KEY)
      if (pending === 'true') {
        window.sessionStorage.removeItem(NAV_PENDING_KEY)
        return true
      }
    } catch {
      // ignore
    }
    return false
  }

  const [open, setOpen] = useState(() => defaultOpen || shouldOpenAfterNav())
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [typing, setTyping] = useState(false)
  const [mascotReaction, setMascotReaction] = useState<MascotReaction | null>(null)
  const [hideBubble, setHideBubble] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  )

  const speakTimerRef = useRef<number | null>(null)
  const botContainerRef = useRef<HTMLDivElement>(null)

  // Track responsive screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Save messages to storage
  useEffect(() => {
    if (persist) adapter.save(storageKey, messages)
  }, [messages, persist, adapter, storageKey])

  // Click outside to close chat panel (unless clicking on the mascot)
  useEffect(() => {
    if (!open) return

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node
      const chatPanel = botContainerRef.current?.querySelector('.wb-chat-panel')
      const mascotAnchor = botContainerRef.current?.querySelector('.wb-trigger-anchor')

      if (
        chatPanel &&
        !chatPanel.contains(target) &&
        (!mascotAnchor || !mascotAnchor.contains(target))
      ) {
        setOpen(false)
      }
    }

    const timer = window.setTimeout(() => {
      window.addEventListener('mousedown', handleClickOutside)
      window.addEventListener('touchstart', handleClickOutside, { passive: true })
    }, 100)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('touchstart', handleClickOutside)
    }
  }, [open])

  // Custom window event triggers
  useEffect(() => {
    const toggle = () => setOpen((prev) => !prev)
    const show = () => setOpen(true)
    const hide = () => setOpen(false)

    window.addEventListener('website-bot:toggle', toggle)
    window.addEventListener('website-bot:open', show)
    window.addEventListener('website-bot:close', hide)
    window.addEventListener('mascot-chat:toggle', toggle)
    window.addEventListener('mascot-chat:open', show)

    return () => {
      window.removeEventListener('website-bot:toggle', toggle)
      window.removeEventListener('website-bot:open', show)
      window.removeEventListener('website-bot:close', hide)
      window.removeEventListener('mascot-chat:toggle', toggle)
      window.removeEventListener('mascot-chat:open', show)
    }
  }, [])

  // Auto-navigate handler
  const executeNavigation = useCallback(
    (targetPath: string) => {
      setMascotReaction('thinking')
      setHideBubble(true)
      try {
        window.sessionStorage.setItem(NAV_PENDING_KEY, 'true')
      } catch {
        // ignore
      }

      if (onNavigate) {
        onNavigate(targetPath)
        window.setTimeout(() => {
          setOpen(true)
          setMascotReaction('speaking')
          setHideBubble(true)
          window.setTimeout(() => setMascotReaction(null), 2500)
        }, 350)
      } else {
        window.location.assign(targetPath)
      }
    },
    [onNavigate]
  )

  // Action dispatcher
  const handleAction = useCallback(
    (action: ChatAction) => {
      // Clear suggestion chips when any action is clicked
      setMessages((prev) =>
        prev.map((msg) => (msg.suggestions ? { ...msg, suggestions: undefined } : msg))
      )

      if (action.type === 'navigate') {
        executeNavigation(action.target)
      } else if (action.type === 'external_link') {
        window.open(action.url, '_blank', 'noopener,noreferrer')
      } else if (action.type === 'call') {
        const phone =
          action.phone ??
          ((knowledgeMeta?.organization?.phones as string[])?.[0] || '')
        if (phone) window.location.href = `tel:${phone.replace(/[^+\d]/g, '')}`
      } else if (action.type === 'whatsapp') {
        const waUrl =
          action.url ?? (knowledgeMeta?.organization?.whatsapp as string | undefined)
        if (waUrl) window.open(waUrl, '_blank', 'noopener,noreferrer')
      }
    },
    [executeNavigation, knowledgeMeta]
  )

  // Send message
  const handleSend = useCallback(
    (raw: string) => {
      const q = raw.trim()
      if (!q || typing) return

      // Add user message & CLEAR suggestions from older messages immediately
      setMessages((prev) => [
        ...prev.map((msg) => (msg.suggestions ? { ...msg, suggestions: undefined } : msg)),
        { id: uid(), role: 'user', content: q, timestamp: Date.now() },
      ])
      setInput('')
      setTyping(true)

      // While searching: Mascot thinking!
      setMascotReaction('thinking')
      setHideBubble(true)

      window.setTimeout(() => {
        const result = search.answer(q)

        setMessages((prev) => [
          ...prev,
          {
            id: uid(),
            role: 'assistant',
            content: result.text,
            timestamp: Date.now(),
            actions: result.actions,
            suggestions: result.suggestions,
            products: result.products,
          },
        ])
        setTyping(false)

        // If direct navigation was detected, execute it
        if (result.isNavigation && result.targetPath) {
          executeNavigation(result.targetPath)
          return
        }

        // Answer generated: Mascot lip-sync speaking
        setMascotReaction('speaking')
        setHideBubble(true)
        if (speakTimerRef.current) window.clearTimeout(speakTimerRef.current)
        speakTimerRef.current = window.setTimeout(() => {
          setMascotReaction(null)
          setHideBubble(false)
        }, 3000)
      }, 260)
    },
    [search, typing, executeNavigation]
  )

  // Clear conversation
  const handleClear = () => {
    const fresh: ChatMessage[] = [
      {
        id: 'welcome',
        role: 'assistant',
        content: welcomeMessage,
        timestamp: Date.now(),
        suggestions: welcomeSuggestions,
      },
    ]
    setMessages(fresh)
    if (persist) adapter.save(storageKey, fresh)
  }

  // Handle Mascot Click:
  // - If closed: 1st do the default reaction cycle, then open chat box after 350ms.
  // - If open: continue cycling reactions WITHOUT closing chat box.
  const handleTriggerClick = () => {
    if (!open) {
      window.setTimeout(() => {
        setOpen(true)
      }, 350)
    }
  }

  const isMascotMode = !triggerElement && !triggerImage && mascot?.enabled !== false
  const themeVars = buildThemeVariables(theme)

  // Calculate dynamic bottom positioning for chat box above mascot
  const mascotSize = isMobile ? mascot?.mobileSize ?? 84 : mascot?.size ?? 140
  const mascotBottom = isMobile
    ? mascot?.mobileBottom ?? DEFAULT_THEME.mobileBottom
    : mascot?.desktopBottom ?? DEFAULT_THEME.desktopBottom
  const chatBottomOffset = mascotBottom + mascotSize + 14

  return (
    <div
      ref={botContainerRef}
      className={`wb-root-container ${className}`}
      style={{
        ...themeVars,
        '--wb-chat-bottom-desktop': `${chatBottomOffset}px`,
        '--wb-chat-bottom-mobile': `${mascotBottom + mascotSize + 10}px`,
        ...style,
      } as React.CSSProperties}
    >
      <ChatBox
        open={open}
        onClose={() => setOpen(false)}
        onClear={handleClear}
        messages={messages}
        typing={typing}
        input={input}
        onInputChange={setInput}
        onSend={handleSend}
        onAction={handleAction}
        title={theme?.headerTitle ?? knowledgeMeta?.assistant?.name ?? 'Website Assistant'}
        subtitle={theme?.headerSubtitle ?? 'Online & ready to help'}
        avatar={theme?.headerAvatar}
        placeholder={
          typeof knowledgeMeta?.assistant?.placeholder === 'string'
            ? knowledgeMeta.assistant.placeholder
            : 'Ask me anything...'
        }
        footer={footer}
        theme={theme}
      />

      <div className="wb-trigger-anchor">
        {isMascotMode ? (
          <Mascot
            directions={mascot?.directions}
            reactions={mascot?.reactions}
            size={mascotSize}
            label={mascot?.label ?? knowledgeMeta?.assistant?.name ?? 'Assistant'}
            activeReaction={mascotReaction}
            hideSpeechBubble={hideBubble || open}
            idleTimeoutSeconds={mascot?.idleTimeoutSeconds ?? 15}
            idlePhrases={mascot?.idlePhrases}
            idleReaction={mascot?.idleReaction ?? 'hi'}
            onClick={handleTriggerClick}
          />
        ) : (
          <button
            type="button"
            onClick={handleTriggerClick}
            className="wb-custom-trigger"
            aria-label={triggerAriaLabel}
          >
            {triggerElement ? (
              triggerElement
            ) : triggerImage ? (
              <img src={triggerImage} alt={triggerAriaLabel} className="wb-trigger-img" />
            ) : triggerIcon ? (
              triggerIcon
            ) : (
              <span className="wb-default-trigger-icon">💬</span>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
export default WebsiteBot
