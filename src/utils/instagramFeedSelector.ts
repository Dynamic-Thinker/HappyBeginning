import { InstagramPost } from '../data/instagramFeed'

/**
 * Deterministic PRNG using the Mulberry32 algorithm.
 * Produces a pseudo-random number in [0, 1) deterministically seeded by an integer.
 */
function mulberry32(seed: number): () => number {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Generate a deterministic integer seed from a Date instance (YYYYMMDD).
 * Guarantees that all users see the exact same selection on the same calendar day,
 * and the selection deterministically updates at midnight.
 */
export function getDeterministicDaySeed(date: Date = new Date()): number {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return year * 10000 + month * 100 + day
}

export const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000

/**
 * Check if a post was published within the last 30 days relative to referenceDate.
 */
export function isRecentPost(post: InstagramPost, referenceDate: Date = new Date()): boolean {
  const postTime = new Date(post.publishedAt).getTime()
  if (isNaN(postTime)) return false
  const cutoffTime = referenceDate.getTime() - THIRTY_DAYS_MS
  return postTime >= cutoffTime
}

export interface FeedSelectionOptions {
  /** Target total number of items to display (default 10, typically 8–12) */
  targetSize?: number
  /** Reference date for calculation (defaults to current system date) */
  referenceDate?: Date
}

export interface FeedSelectionResult {
  /** The final ordered feed to render */
  items: InstagramPost[]
  /** Subset of items that qualify as recent (published <= 30 days ago) */
  recentItems: InstagramPost[]
  /** Subset of items selected from older posts via deterministic daily shuffle */
  olderSelectedItems: InstagramPost[]
  /** Total count of all available candidate posts */
  totalAvailable: number
  /** Today's deterministic seed */
  daySeed: number
}

/**
 * Core Feed Selection Algorithm
 * 
 * Rules:
 * 1. RECENT CONTENT (Published <= 30 days ago):
 *    - Always prioritized first.
 *    - Displayed in strict newest-first order (descending publishedAt).
 *    - NEVER randomized or removed.
 * 2. OLDER CONTENT (Published > 30 days ago):
 *    - Fills the remaining feed slots up to targetSize (typically 8–12 items).
 *    - Randomly selected and ordered using a date-based deterministic seed.
 *    - Stays identical throughout each day, changes on the next day.
 *    - Guaranteed ZERO duplicates.
 * 3. OVERFLOW EDGE CASE:
 *    - If recent content count >= targetSize, display ALL recent content.
 */
export function selectInstagramFeed(
  allPosts: InstagramPost[],
  options?: FeedSelectionOptions
): FeedSelectionResult {
  const targetSize = options?.targetSize ?? 10
  const referenceDate = options?.referenceDate ?? new Date()
  const daySeed = getDeterministicDaySeed(referenceDate)
  const cutoffTime = referenceDate.getTime() - THIRTY_DAYS_MS

  // 1. Partition into Recent and Older
  const recentPosts: InstagramPost[] = []
  const olderPosts: InstagramPost[] = []

  for (const post of allPosts) {
    const postTime = new Date(post.publishedAt).getTime()
    if (!isNaN(postTime) && postTime >= cutoffTime) {
      recentPosts.push(post)
    } else {
      olderPosts.push(post)
    }
  }

  // 2. Strict Newest-First Sort for Recent items (never randomized)
  recentPosts.sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  })

  // 3. If recent items already satisfy or exceed the target size, display all recent items
  if (recentPosts.length >= targetSize) {
    return {
      items: recentPosts,
      recentItems: recentPosts,
      olderSelectedItems: [],
      totalAvailable: allPosts.length,
      daySeed,
    }
  }

  // 4. Determine how many older items are needed
  const neededOlderCount = Math.min(targetSize - recentPosts.length, olderPosts.length)

  // 5. Deterministic Fisher-Yates Shuffle on older posts using today's calendar seed
  const prng = mulberry32(daySeed)
  const shuffledOlder = [...olderPosts]

  for (let i = shuffledOlder.length - 1; i > 0; i--) {
    const j = Math.floor(prng() * (i + 1))
    ;[shuffledOlder[i], shuffledOlder[j]] = [shuffledOlder[j], shuffledOlder[i]]
  }

  const olderSelected = shuffledOlder.slice(0, neededOlderCount)

  // 6. Concatenate recent (strict chronological order) + deterministically sampled older
  const finalFeed = [...recentPosts, ...olderSelected]

  return {
    items: finalFeed,
    recentItems: recentPosts,
    olderSelectedItems: olderSelected,
    totalAvailable: allPosts.length,
    daySeed,
  }
}

/**
 * Formats a post's publication date into human-readable text.
 * E.g., "3 days ago", "Nov 24, 2026"
 */
export function formatPostDate(isoDateString: string, referenceDate: Date = new Date()): string {
  const date = new Date(isoDateString)
  if (isNaN(date.getTime())) return ''

  const diffMs = referenceDate.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000))
  const diffHours = Math.floor(diffMs / (60 * 60 * 1000))

  if (diffHours < 1) {
    return 'Just now'
  }
  if (diffHours < 24) {
    return `${diffHours}h ago`
  }
  if (diffDays === 1) {
    return 'Yesterday'
  }
  if (diffDays < 7) {
    return `${diffDays} days ago`
  }
  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7)
    return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`
  }

  // Older date format
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
