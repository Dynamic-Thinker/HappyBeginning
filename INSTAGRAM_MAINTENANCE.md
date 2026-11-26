# Instagram Feed — Maintenance & Content Guide

This document describes how the custom Instagram feed on the **Find Us page** (`/locations/mogappair-east`) operates and provides instructions for adding and updating posts and Reels from **[@happybeginning_](https://www.instagram.com/happybeginning_/)**.

---

## 1. Architectural Highlights (Zero API, Zero Cost, 100% Reliable)

- **Strictly No API**: Does not require Instagram Graph API, Meta Developer apps, OAuth, access tokens, or backend scrapers.
- **Zero Expiring CDN URLs**: Uses authorized, stable local thumbnails hosted inside `/public/images/` or `/public/assets/`, preventing broken images when Instagram CDN links expire.
- **Official Instagram Permalinks**: Every post directly connects to the real Instagram post/Reel URL and provides an official embed toggle and "Open on Instagram" action.
- **Fully Responsive**: Features dedicated 9:16 vertical cards for Reels, 4:5 / 1:1 cards for photos and carousels, touch swipe filmstrip, and accessible keyboard-controlled lightbox modal (`Escape`, `ArrowLeft`, `ArrowRight`).

---

## 2. How to Add a New Post or Reel (Under 60 Seconds)

All content is managed in a single, typed file:
📁 **[`src/data/instagramFeed.ts`](file:///n:/Ausdaure/HappyBeginning/src/data/instagramFeed.ts)**

### Step 1: Copy the Instagram Post / Reel Link
Visit [https://www.instagram.com/happybeginning_/](https://www.instagram.com/happybeginning_/) and copy the post or Reel URL:
- Reel URL format: `https://www.instagram.com/reel/DCx7Q90L1aB/`
- Photo/Carousel URL format: `https://www.instagram.com/p/DCrq4M2P9zK/`

### Step 2: Add or Select a Thumbnail
Place your thumbnail image in `public/images/` or choose an existing high-res asset in `public/assets/menu/` (e.g. `/assets/menu/waffles/Chocolate_drizzle_on_waffle_63cd2831.jpg` or `/images/waffle.jpg`).

### Step 3: Add the Item to `INSTAGRAM_FEED_ITEMS`
Insert a new object at the top of the `INSTAGRAM_FEED_ITEMS` array:

```typescript
{
  id: 'ig-reel-dec-01',
  url: 'https://www.instagram.com/reel/YOUR_REEL_ID/',
  type: 'REEL', // 'REEL' | 'IMAGE' | 'CAROUSEL'
  thumbnailUrl: '/assets/menu/waffles/Biscoff_waffle_on_white_surface_3899d47c.jpg',
  caption: 'Crispy golden waffle drizzled with warm Belgian milk chocolate! Fresh daily at Pari Salai, Mogappair East. 🧇🍫',
  publishedAt: '2026-12-01T17:30:00Z', // ISO 8601 date string
  likesCount: 1450,
  commentsCount: 92,
  viewsCount: '32.4K', // Shown for Reels
  aspectRatio: '9:16', // '9:16' for Reels, '4:5' or '1:1' for photos
  tags: ['#HappyBeginning', '#MogappairEast', '#BelgianWaffles'],
  locationName: 'Happy Beginning • Mogappair East',
}
```

For **Multi-Photo Carousels**, set `type: 'CAROUSEL'` and supply `carouselImages`:
```typescript
{
  id: 'ig-carousel-dec-02',
  url: 'https://www.instagram.com/p/YOUR_POST_ID/',
  type: 'CAROUSEL',
  thumbnailUrl: '/images/gallery-1.jpg',
  carouselImages: [
    '/images/gallery-1.jpg',
    '/images/gallery-2.jpg',
    '/images/gallery-3.jpg',
  ],
  caption: 'Swipe through our signature dessert boxes ready for takeaway! 📦✨',
  publishedAt: '2026-12-02T16:00:00Z',
  likesCount: 920,
  commentsCount: 54,
  aspectRatio: '4:5',
}
```

---

## 3. Feed Selection Logic

The feed selector is implemented in:
📁 **[`src/utils/instagramFeedSelector.ts`](file:///n:/Ausdaure/HappyBeginning/src/utils/instagramFeedSelector.ts)**

The selection logic follows two strict rules:

### 1. Recent Content (Published <= 30 Days Ago)
- **Always Prioritized**: Every post published within the last 30 days is included.
- **Strict Chronological Order**: Displayed in strict newest-first order.
- **Never Randomized**: These items are never excluded or randomly reordered.
- **Overflow Rule**: If there are more than 10 recent items, all recent items are displayed.

### 2. Older Content (Published > 30 Days Ago)
- **Fill Remaining Slots**: Older posts fill the remaining slots up to the target size (default 10 items).
- **Date-Based Deterministic Seed**: Older posts are shuffled using Mulberry32 PRNG seeded by today's calendar date:
  $$\text{Seed} = \text{Year} \times 10000 + \text{Month} \times 100 + \text{Day}$$
- **Stable Daily Selection**: Every visitor throughout the day sees the exact same curated selection.
- **Daily Rotation**: At midnight, the seed advances and a fresh, deterministic set of older posts is selected.
- **Zero Duplicates**: Partitioning by the 30-day cutoff mathematically guarantees zero duplicate entries.

---

## 4. User Interaction & Accessibility

- **Modal Lightbox**: Clicking any card opens a high-resolution lightbox with caption details, engagement stats, location, and direct links.
- **Reel Playback**: Displays a 9:16 vertical card with play badge, view counts, and an instant "Watch on Instagram" or official embed view.
- **Multi-Photo Carousels**: Includes dot navigation and prev/next slide arrows.
- **Keyboard Controls**:
  - `Escape`: Closes the lightbox.
  - `ArrowLeft`: Navigates to the previous post.
  - `ArrowRight`: Navigates to the next post.
- **Copy Link**: Provides instant clipboard copy with a visual "Copied!" confirmation badge.
- **Follow Button**: Prominently directs visitors to `https://www.instagram.com/happybeginning_/`.
