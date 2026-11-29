import Fuse from 'fuse.js'
import type {
  ChatAction,
  ChatKnowledge,
  KnowledgeEntry,
  KnowledgeProduct,
  WebsiteBotKnowledge,
} from './types'

const normalize = (value: string) =>
  value
    .toLocaleLowerCase()
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N}₹$€£/]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'can', 'could',
  'did', 'do', 'does', 'for', 'from', 'get', 'give', 'have', 'has', 'how',
  'i', 'if', 'in', 'into', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'our',
  'please', 'show', 'tell', 'that', 'the', 'their', 'there', 'these', 'this',
  'to', 'us', 'was', 'we', 'what', 'when', 'where', 'which', 'who', 'why',
  'will', 'with', 'would', 'you', 'your', 'hey', 'hi', 'hello', 'want',
])

function canonicalToken(token: string): string {
  const special: Record<string, string> = {
    delivery: 'deliver',
    deliveries: 'deliver',
    delivered: 'deliver',
    delivering: 'deliver',
    waffles: 'waffle',
    pancakes: 'pancake',
    products: 'product',
    items: 'item',
    desserts: 'dessert',
    timing: 'time',
    timings: 'time',
    hours: 'hour',
    prices: 'price',
    locations: 'location',
  }
  if (special[token]) return special[token]
  if (token.length > 5 && token.endsWith('ies')) return `${token.slice(0, -3)}y`
  if (token.length > 5 && token.endsWith('ing')) return token.slice(0, -3)
  if (token.length > 4 && token.endsWith('ed')) return token.slice(0, -2)
  if (token.length > 4 && token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1)
  return token
}

function tokenize(value: string, includeStopWords = false): string[] {
  const words = normalize(value).split(' ').filter(Boolean)
  return words
    .map(canonicalToken)
    .filter((word) => word.length > 1 && (includeStopWords || !STOP_WORDS.has(word)))
}

export interface SearchResult {
  text: string
  suggestions?: string[]
  actions?: ChatAction[]
  products?: KnowledgeProduct[]
  isNavigation?: boolean
  targetPath?: string
}

interface SearchDocument extends KnowledgeEntry {
  product?: KnowledgeProduct
  legacyAction?: ChatAction
  legacySuggestions?: string[]
}

interface RankedDocument {
  item: SearchDocument
  score: number
  fuseSimilarity: number
  overlap: number
  matchedTokens: string[]
}

const unique = <T,>(items: T[]): T[] => Array.from(new Set(items))

function safeInternalPath(path: string): boolean {
  return path.startsWith('/') && !path.startsWith('//') && !/^[a-z][a-z\d+.-]*:/i.test(path)
}

/**
 * External chatbot destinations are deliberately restricted to HTTPS URLs.
 * Reject protocol-relative URLs, credentials, and non-web schemes.
 */
function safeExternalUrl(target: string): boolean {
  try {
    const url = new URL(target)
    return (
      url.protocol === 'https:' &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password
    )
  } catch {
    return false
  }
}

function isSafeNavigationTarget(target: string): boolean {
  return safeInternalPath(target) || safeExternalUrl(target)
}

function getNavigationAction(target: string, doc: SearchDocument): ChatAction | undefined {
  if (safeInternalPath(target)) {
    const label =
      doc.quickSuggestion?.find((suggestion) => /^open\s+/i.test(suggestion)) ??
      `Open ${doc.question.replace(/[?.!]$/, '')}`
    return { type: 'navigate', target, label }
  }

  if (!safeExternalUrl(target)) return undefined

  const hostname = new URL(target).hostname.toLowerCase()
  let label = 'Open external link'
  if (hostname.includes('swiggy')) label = 'Open Swiggy'
  else if (hostname.includes('zomato')) label = 'Open Zomato'
  else if (hostname.includes('district')) label = 'Open District'
  else if (hostname === 'wa.me' || hostname.includes('whatsapp')) label = 'Chat on WhatsApp'
  else if (hostname.includes('ausdauergroups')) label = 'Visit Ausdauer Groups'

  return { type: 'external_link', url: target, label }
}

function isNavigationTemplate(doc: SearchDocument): boolean {
  return (
    doc.id.startsWith('navigation-') ||
    doc.id.startsWith('section-') ||
    /^(take me to|open( the)?|go to|navigate to|visit|show me|i want to visit|where can i find)\b/i.test(
      doc.question.trim()
    )
  )
}

function isNavigationRequest(query: string): boolean {
  return /\b(take me|go to|open|navigate|redirect|bring me|visit|show me|where can i find|i want to visit)\b/i.test(
    query
  )
}

function toFlatEntries(knowledge: WebsiteBotKnowledge): SearchDocument[] {
  if (Array.isArray(knowledge)) {
    return knowledge
      .filter((entry) => entry && typeof entry.question === 'string' && typeof entry.answer === 'string')
      .map((entry) => ({
        id: String(entry.id ?? `entry-${Math.random().toString(36).slice(2)}`),
        keywords: Array.isArray(entry.keywords) ? entry.keywords : [],
        question: entry.question,
        answer: entry.answer,
        navigation: entry.navigation ?? '',
        quickSuggestion: Array.isArray(entry.quickSuggestion) ? entry.quickSuggestion : [],
      }))
  }

  const legacy = knowledge as ChatKnowledge
  const docs: SearchDocument[] = []
  const push = (
    id: string,
    keywords: string[],
    question: string,
    answer: string,
    navigation = '',
    quickSuggestion: string[] = [],
    extras: Partial<SearchDocument> = {}
  ) => {
    docs.push({
      id,
      keywords,
      question,
      answer,
      navigation,
      quickSuggestion,
      ...extras,
    })
  }

  for (const faq of legacy.faqs ?? []) {
    push(
      `legacy-${faq.id ?? 'faq'}-${docs.length}`,
      [faq.question, ...(faq.aliases ?? [])],
      faq.question,
      faq.answer
    )
  }

  for (const category of legacy.categories ?? []) {
    const name = String(category.name ?? category.title ?? 'Category')
    const description = String(category.description ?? '')
    const startingPrice = category.startingPriceINR ?? category.startingPrice
    push(
      `legacy-category-${String(category.id ?? docs.length)}`,
      [name, String(category.id ?? ''), String(category.slug ?? ''), 'menu', 'category', 'products'],
      `What items are available in ${name}?`,
      [description, startingPrice ? `Starting price ₹${startingPrice}` : ''].filter(Boolean).join(' ')
    )
  }

  for (const product of legacy.products ?? []) {
    push(
      `legacy-product-${product.id ?? docs.length}`,
      [product.name, product.category ?? '', ...(product.aliases ?? [])],
      `Tell me about ${product.name}.`,
      `${product.name}. ${product.description ?? ''} ${
        product.priceDisplay ?? (product.price != null ? `₹${product.price}` : '')
      }`,
      '',
      [],
      { product }
    )
  }

  for (const intent of legacy.conversationIntents ?? []) {
    push(
      `legacy-intent-${intent.id ?? docs.length}`,
      [intent.id ?? '', ...(intent.examples ?? [])],
      intent.examples?.[0] ?? intent.id ?? 'Conversation intent',
      intent.answer,
      '',
      intent.suggestions ?? [],
      intent.action ? { legacyAction: intent.action } : {}
    )
  }

  for (const route of legacy.navigation?.routes ?? []) {
    push(
      `navigation-${route.id ?? docs.length}`,
      [route.label, route.path, ...(route.aliases ?? [])],
      `Take me to ${route.label}.`,
      `Opening ${route.label}.`,
      route.path,
      [`Open ${route.label}`]
    )
  }

  const org = (legacy.organization ?? {}) as Record<string, any>
  const facts: Array<[string, string[], unknown]> = [
    ['address', ['address', 'location', 'where is the shop'], org.address],
    ['landmark', ['landmark', 'directions', 'nearby'], org.landmark],
    ['hours', ['opening hours', 'timing', 'when open', 'closing time'], typeof org.hours === 'string' ? org.hours : org.hours?.display],
    ['phone', ['phone', 'call', 'contact number'], Array.isArray(org.phones) ? org.phones.join(', ') : org.phones],
    ['allergens', ['allergy', 'allergens', 'nuts', 'gluten', 'milk'], org.allergenNote],
    ['dietary', ['vegetarian', 'eggless', 'egg'], org.vegEggNote],
    ['payment', ['payment', 'upi', 'cash', 'card'], org.paymentNote],
    ['parking', ['parking', 'car park', 'bike park'], org.amenities?.parking],
    ['wifi', ['wifi', 'internet'], org.amenities?.wifi],
    ['price', ['price', 'cost', 'in-store price'], org.inStorePriceNote],
    ['party', ['party order', 'bulk order', 'birthday'], org.partyOrders],
  ]
  for (const [id, keywords, value] of facts) {
    if (value) {
      const answer = typeof value === 'string' ? value : JSON.stringify(value)
      push(`legacy-org-${id}`, keywords, keywords[0], answer)
    }
  }

  for (const item of legacy.generalKnowledge ?? []) {
    const row = item as Record<string, unknown>
    const question = String(row.question ?? row.title ?? row.topic ?? row.id ?? 'Information')
    const answer = String(row.answer ?? row.content ?? '')
    const aliases = Array.isArray(row.questionAliases)
      ? row.questionAliases.map(String)
      : Array.isArray(row.aliases)
        ? row.aliases.map(String)
        : []
    if (answer) push(`legacy-general-${String(row.id ?? docs.length)}`, [question, ...aliases], question, answer)
  }

  return docs
}

export function createKnowledgeSearch(knowledge: WebsiteBotKnowledge) {
  const docs = toFlatEntries(knowledge)
  const legacy = Array.isArray(knowledge) ? undefined : (knowledge as ChatKnowledge)
  const fallback =
    legacy?.assistant?.fallback ??
    docs.find((doc) => doc.id.startsWith('assistant-fallback'))?.answer ??
    'I could not find that information. Please try asking about the menu, products, prices, delivery or store details.'
  const fallbackSuggestions =
    legacy?.assistant?.quickSuggestions?.map((item) => item.label) ??
    docs.find((doc) => doc.id.startsWith('assistant-welcome'))?.quickSuggestion ??
    ['Explore Menu', 'Find Us', 'Order Online']

  const fuse = new Fuse(docs, {
    includeScore: true,
    shouldSort: true,
    threshold: 0.72,
    ignoreLocation: true,
    distance: 1000,
    minMatchCharLength: 2,
    findAllMatches: true,
    keys: [
      { name: 'keywords', weight: 0.42 },
      { name: 'question', weight: 0.30 },
      { name: 'answer', weight: 0.25 },
      { name: 'navigation', weight: 0.03 },
    ],
  })

  const fuseIndex = new Map<string, number>()
  function rank(query: string): RankedDocument[] {
    const fuseHits = fuse.search(query)
    for (const hit of fuseHits) {
      fuseIndex.set(hit.item.id, hit.score ?? 1)
    }

    const queryTokens = unique(tokenize(query))
    const querySet = new Set(queryTokens)
    const ranked: RankedDocument[] = []

    for (const item of docs) {
      const keywordTokens = new Set(tokenize(item.keywords.join(' ')))
      const questionTokens = new Set(tokenize(item.question))
      // Do not let repeated boilerplate (e.g. the delivery-price disclaimer)
      // create false matches against unrelated product answers.
      const searchableAnswer = item.answer.replace(
        /delivery-platform prices may differ\.?/gi,
        ''
      )
      const answerTokens = new Set(tokenize(searchableAnswer))
      const allTokens = new Set([...keywordTokens, ...questionTokens, ...answerTokens])

      const matchedTokens = queryTokens.filter((token) => allTokens.has(token))
      const keywordMatches = queryTokens.filter((token) => keywordTokens.has(token)).length
      const questionMatches = queryTokens.filter((token) => questionTokens.has(token)).length
      const answerMatches = queryTokens.filter((token) => answerTokens.has(token)).length

      const coverage = queryTokens.length ? matchedTokens.length / queryTokens.length : 0
      const keywordCoverage = queryTokens.length ? keywordMatches / queryTokens.length : 0
      const questionCoverage = queryTokens.length ? questionMatches / queryTokens.length : 0
      const answerCoverage = queryTokens.length ? answerMatches / queryTokens.length : 0
      const overlap = Math.min(
        1,
        coverage * 0.72 +
          keywordCoverage * 0.14 +
          questionCoverage * 0.09 +
          answerCoverage * 0.05
      )

      const fuseScore = fuseIndex.get(item.id)
      const fuseSimilarity = fuseScore == null ? 0 : 1 - fuseScore
      // Token overlap is an additive relevance bonus. It rescues short stored terms
      // that appear anywhere inside a much longer natural-language query.
      const score = fuseSimilarity * 0.64 + overlap * 0.36

      if (fuseScore != null || matchedTokens.length > 0) {
        ranked.push({ item, score, fuseSimilarity, overlap, matchedTokens })
      }
    }

    fuseIndex.clear()
    return ranked.sort((a, b) => b.score - a.score)
  }

  function answer(query: string): SearchResult {
    const q = query.trim()
    if (!q) return { text: fallback, suggestions: fallbackSuggestions }

    const normalizedQuery = normalize(q)
    const queryTokens = unique(tokenize(q))
    const ranked = rank(q)

    if (!ranked.length) {
      return {
        text: fallback,
        actions: legacy?.assistant?.fallbackAction ? [legacy.assistant.fallbackAction] : undefined,
        suggestions: fallbackSuggestions,
      }
    }

    // Navigation is intentionally gated. A record having a navigation value
    // does not cause navigation for ordinary information questions.
    const navigationDocs = ranked.filter(
      (candidate) =>
        candidate.item.navigation &&
        isSafeNavigationTarget(candidate.item.navigation) &&
        isNavigationTemplate(candidate.item)
    )

    const exactNavigation = navigationDocs.find((candidate) => {
      const exactPhrases = [
        candidate.item.question,
        ...candidate.item.keywords,
        candidate.item.navigation,
      ].map(normalize)
      return exactPhrases.includes(normalizedQuery)
    })

    const navigationCandidate =
      exactNavigation ??
      (isNavigationRequest(q) ? navigationDocs[0] : undefined)

    if (navigationCandidate) {
      const target = navigationCandidate.item.navigation
      const action = getNavigationAction(target, navigationCandidate.item)
      const label = action?.label ?? 'Open link'
      return {
        text: navigationCandidate.item.answer || `Opening ${label.replace(/^Open /, '')}.`,
        actions: action ? [action] : undefined,
        suggestions: navigationCandidate.item.quickSuggestion,
        isNavigation: true,
        targetPath: safeInternalPath(target) ? target : undefined,
      }
    }

    const answerRanked = ranked.filter(
      (candidate) => !candidate.item.navigation || !isNavigationTemplate(candidate.item)
    )
    if (!answerRanked.length) {
      return { text: fallback, suggestions: fallbackSuggestions }
    }

    const best = answerRanked[0]
    // For multi-part questions, combine only records that contribute additional
    // query-token coverage. This lets a sentence retrieve delivery + area +
    // product facts without dumping unrelated nearby results.
    const selected: RankedDocument[] = [best]
    const covered = new Set(best.matchedTokens)
    if (queryTokens.length >= 3) {
      for (const candidate of answerRanked.slice(1, 12)) {
        if (selected.length >= 4) break
        if (candidate.score < Math.max(0.16, best.score * 0.48)) continue
        if (candidate.overlap < 0.12) continue
        const addsCoverage = candidate.matchedTokens.some((token) => !covered.has(token))
        if (!addsCoverage) continue
        selected.push(candidate)
        candidate.matchedTokens.forEach((token) => covered.add(token))
      }
    }

    const answers = unique(
      selected
        .map((candidate) => candidate.item.answer.trim())
        .filter(Boolean)
    )
    const text =
      answers.length > 1
        ? answers.map((value) => `• ${value}`).join('\n')
        : answers[0] ?? fallback

    const suggestions = unique(
      selected.flatMap((candidate) => candidate.item.quickSuggestion ?? [])
    ).slice(0, 5)

    const products = unique(
      selected.map((candidate) => candidate.item.product).filter(Boolean) as KnowledgeProduct[]
    )

    const actions: ChatAction[] = []
    for (const candidate of selected) {
      if (candidate.item.legacyAction) actions.push(candidate.item.legacyAction)
      if (candidate.item.navigation && isSafeNavigationTarget(candidate.item.navigation)) {
        // Offer internal or external navigation as a button for factual results.
        // Never redirect automatically for an ordinary information question.
        const navigationAction = getNavigationAction(candidate.item.navigation, candidate.item)
        if (navigationAction) actions.push(navigationAction)
      }
    }

    return {
      text,
      suggestions: suggestions.length ? suggestions : undefined,
      actions: actions.length ? unique(actions.map((a) => JSON.stringify(a))).map((a) => JSON.parse(a) as ChatAction) : undefined,
      products: products.length ? products : undefined,
    }
  }

  return { answer, docs }
}
