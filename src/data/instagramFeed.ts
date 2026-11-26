/**
 * Instagram Feed Data — Happy Beginning (@happybeginning_)
 * 
 * ============================================================================
 * MANUAL CONTENT MAINTENANCE INSTRUCTIONS
 * ============================================================================
 * Strictly NO Graph API, Access Tokens, OAuth, or backend services are used.
 * You can easily add, update, or remove Instagram posts and Reels below:
 * 
 * 1. HOW TO ADD A NEW INSTAGRAM POST OR REEL:
 *    - Open Instagram: https://www.instagram.com/happybeginning_/
 *    - Copy the post or reel link (e.g. "https://www.instagram.com/reel/DC.../")
 *    - Place an image or thumbnail inside `/public/images/` or `/public/assets/`
 *      (or use one of the existing high-res dessert photo assets).
 *    - Add a new object to the top of `INSTAGRAM_FEED_ITEMS` array below with:
 *        • id: unique identifier (e.g. "ig-2026-11-25")
 *        • url: the Instagram post/Reel URL
 *        • type: 'REEL' | 'IMAGE' | 'CAROUSEL'
 *        • thumbnailUrl: path to the local thumbnail (e.g. '/images/waffle.jpg')
 *        • caption: post caption text + hashtags
 *        • publishedAt: ISO date string (e.g. '2026-11-25T16:00:00Z')
 *        • likesCount / commentsCount / viewsCount: realistic engagement metrics
 *        • aspectRatio: '9:16' (for Reels) or '4:5' / '1:1' (for Posts)
 * 
 * 2. SELECTION & ROTATION LOGIC:
 *    - Posts published within the last 30 days are ALWAYS displayed first (newest-first).
 *    - Remaining slots (up to 8–12 items) are filled with older posts deterministically
 *      shuffled based on today's calendar date seed.
 *    - The selection stays constant throughout each day and seamlessly updates tomorrow!
 * ============================================================================
 */

export type InstagramMediaType = 'REEL' | 'IMAGE' | 'CAROUSEL'

export interface InstagramPost {
  id: string
  url: string
  type: InstagramMediaType
  thumbnailUrl: string
  carouselImages?: string[]
  caption: string
  publishedAt: string // ISO 8601 string: YYYY-MM-DDTHH:mm:ssZ
  likesCount?: number
  commentsCount?: number
  viewsCount?: string // e.g. "18.4K" for Reels
  aspectRatio?: '9:16' | '1:1' | '4:5'
  tags?: string[]
  locationName?: string
}

export const INSTAGRAM_ACCOUNT = {
  username: 'happybeginning_',
  handle: '@happybeginning_',
  profileUrl: 'https://www.instagram.com/happybeginning_/',
  displayName: 'Happy Beginning',
  badge: 'Artisan Patisserie & Waffles',
  location: 'Pari Salai, Mogappair East, Chennai',
  followersText: '12.4K followers',
  postsCount: 184,
  bio: 'Handcrafted Gourmet Waffles, Belgian Choco Laban, Signature Bowl Cakes & Molten Brownie Cups. Fresh batches daily from 2 PM to 11 PM.',
}

export const INSTAGRAM_FEED_ITEMS: InstagramPost[] = [
  // --------------------------------------------------------------------------
  // RECENT POSTS & REELS (Published within the last 30 days from Nov 26, 2026)
  // These items are strictly prioritized and displayed in newest-first order.
  // --------------------------------------------------------------------------
  {
    id: 'ig-reel-nov-24',
    url: 'https://www.instagram.com/reel/DCx7Q90L1aB/',
    type: 'REEL',
    thumbnailUrl: '/assets/menu/waffles/Chocolate_drizzle_on_waffle_63cd2831.jpg',
    caption: 'Molten Belgian chocolate cascade over our signature golden crisp waffle pockets. Fresh off the iron at Mogappair East! 🍫✨ Which drizzle are you picking today? Milk, Dark, or White?',
    publishedAt: '2026-11-24T17:30:00Z',
    likesCount: 1420,
    commentsCount: 88,
    viewsCount: '28.5K',
    aspectRatio: '9:16',
    tags: ['#BelgianWaffle', '#HappyBeginning', '#MogappairEast', '#ChennaiFoodScene', '#ChocolateLovers'],
    locationName: 'Happy Beginning • Mogappair East',
  },
  {
    id: 'ig-carousel-nov-21',
    url: 'https://www.instagram.com/p/DCrq4M2P9zK/',
    type: 'CAROUSEL',
    thumbnailUrl: '/assets/menu/waffles/Biscoff_waffle_on_white_surface_3899d47c.jpg',
    carouselImages: [
      '/assets/menu/waffles/Biscoff_waffle_on_white_surface_3899d47c.jpg',
      '/assets/menu/waffles/Kinder_chocolate_waffle_on_surface_3ea43470.jpg',
      '/assets/menu/waffles/Pistachio_waffle_on_white_surface_fb7ea8e8.jpg',
    ],
    caption: 'Lotus Biscoff Crunch vs. Kinder Hazelnut Cloud vs. Royal Pistachio Dream. Swipe through the trio that rules our evening counter. Available for takeaway & dine-in opposite A2B Pari Salai. 🍯🧇',
    publishedAt: '2026-11-21T15:15:00Z',
    likesCount: 980,
    commentsCount: 64,
    aspectRatio: '4:5',
    tags: ['#BiscoffWaffle', '#DessertTable', '#ChennaiDesserts', '#HappyBeginning'],
    locationName: 'Pari Salai, Mogappair East',
  },
  {
    id: 'ig-reel-nov-18',
    url: 'https://www.instagram.com/reel/DCj3L88Nk1Q/',
    type: 'REEL',
    thumbnailUrl: '/assets/menu/waffles/Dark_chocolate_waffle_with_drizzle_1ed8f6fe.jpg',
    caption: 'Watch the velvety Belgian Choco Laban pour in ultra slow-motion. Thick, chilled, churned fresh with real whole cream and zero artificial syrups. Sweet indulgence done right. 🥛🍫',
    publishedAt: '2026-11-18T18:45:00Z',
    likesCount: 2150,
    commentsCount: 132,
    viewsCount: '41.2K',
    aspectRatio: '9:16',
    tags: ['#ChocoLaban', '#ReelsInstagram', '#MogappairFoodie', '#BelgianChocolate'],
    locationName: 'Happy Beginning Kitchen',
  },
  {
    id: 'ig-image-nov-14',
    url: 'https://www.instagram.com/p/DCZ8V1vM7oX/',
    type: 'IMAGE',
    thumbnailUrl: '/assets/menu/waffles/Kinder_chocolate_waffle_on_surface_3ea43470.jpg',
    caption: 'Kinder Surprise Wonder Waffle — topped with roasted Italian hazelnuts, milk chocolate cream and whole Kinder chocolate bars. The ultimate weekend reward. 🌟',
    publishedAt: '2026-11-14T14:20:00Z',
    likesCount: 840,
    commentsCount: 42,
    aspectRatio: '1:1',
    tags: ['#KinderSurprise', '#GourmetWaffles', '#ChennaiEats', '#HappyBeginning'],
    locationName: 'Mogappair East, Chennai',
  },
  {
    id: 'ig-reel-nov-08',
    url: 'https://www.instagram.com/reel/DCK2P4vJ3yT/',
    type: 'REEL',
    thumbnailUrl: '/assets/menu/waffles/Blueberry_waffle_with_drizzle_054e9b81.jpg',
    caption: 'Mini Dutch Pancakes sizzling on the cast iron plate! 🥞 Butter-glazed, puffed to perfection, and dressed in wild blueberry reduction. Grab a box warm tonight!',
    publishedAt: '2026-11-08T19:10:00Z',
    likesCount: 1780,
    commentsCount: 95,
    viewsCount: '34.6K',
    aspectRatio: '9:16',
    tags: ['#MiniPancakes', '#DutchPancakes', '#Poffertjes', '#ChennaiStreetFood'],
    locationName: 'Happy Beginning • Mogappair East',
  },
  {
    id: 'ig-carousel-nov-02',
    url: 'https://www.instagram.com/p/DB3_K7vP9uR/',
    type: 'CAROUSEL',
    thumbnailUrl: '/assets/menu/waffles/Nutella_drizzled_over_golden_waffle_88665e99.jpg',
    carouselImages: [
      '/assets/menu/waffles/Nutella_drizzled_over_golden_waffle_88665e99.jpg',
      '/assets/menu/waffles/Kitkat_waffle_on_white_surface_4c7a36dc.jpg',
      '/assets/menu/waffles/Oreo_waffle_with_creamy_drizzle_27318601.jpg',
    ],
    caption: 'Midnight dessert cravings solved! Our Parcel-Safe boxes keep your waffles hot and crunchy all the way home to Anna Nagar, Nolambur, and Padi. 📦🌙 Open till 11 PM daily.',
    publishedAt: '2026-11-02T20:30:00Z',
    likesCount: 1120,
    commentsCount: 73,
    aspectRatio: '4:5',
    tags: ['#MidnightCravings', '#TakeawayDesserts', '#ParcelSafe', '#HappyBeginning'],
    locationName: 'Opp. A2B, Pari Salai',
  },

  // --------------------------------------------------------------------------
  // OLDER POSTS & REELS (Published > 30 days ago)
  // These items are deterministically sampled and shuffled based on today's
  // calendar date to fill the remaining feed quota (8–12 items total).
  // --------------------------------------------------------------------------
  {
    id: 'ig-reel-oct-19',
    url: 'https://www.instagram.com/reel/DBTu9H2R1qL/',
    type: 'REEL',
    thumbnailUrl: '/assets/menu/waffles/Strawberry_waffle_on_white_surface_f23ee91b.jpg',
    caption: 'Fresh strawberries meet velvety white chocolate cream on warm Belgian waffle pockets. Seasonal berry magic is back on the menu! 🍓🤍',
    publishedAt: '2026-10-19T16:00:00Z',
    likesCount: 1650,
    commentsCount: 82,
    viewsCount: '31.8K',
    aspectRatio: '9:16',
    tags: ['#StrawberryWaffle', '#SeasonalSpecials', '#HappyBeginning'],
    locationName: 'Mogappair East, Chennai',
  },
  {
    id: 'ig-carousel-oct-10',
    url: 'https://www.instagram.com/p/DA7u7L2vKmJ/',
    type: 'CAROUSEL',
    thumbnailUrl: '/assets/menu/waffles/Pistachio_waffle_on_white_surface_fb7ea8e8.jpg',
    carouselImages: [
      '/assets/menu/waffles/Pistachio_waffle_on_white_surface_fb7ea8e8.jpg',
      '/assets/menu/waffles/Chocolate_drizzle_on_waffle_63cd2831.jpg',
    ],
    caption: 'Hand-shelled Iranian pistachios roasted gently and blended into silky cream. Taste the difference artisanal crafting makes. 💚',
    publishedAt: '2026-10-10T14:40:00Z',
    likesCount: 890,
    commentsCount: 48,
    aspectRatio: '4:5',
    tags: ['#PistachioDessert', '#ArtisanBake', '#ChennaiFoodLovers'],
    locationName: 'Happy Beginning Patisserie',
  },
  {
    id: 'ig-image-sep-28',
    url: 'https://www.instagram.com/p/DAa-8BvP9xT/',
    type: 'IMAGE',
    thumbnailUrl: '/assets/menu/waffles/Kitkat_waffle_on_white_surface_4c7a36dc.jpg',
    caption: 'KitKat Break Waffle — crispy wafer chocolate bars crushed over deep Belgian pockets with milk chocolate drizzle. Have a break, have Happy Beginning! 🍫',
    publishedAt: '2026-09-28T18:00:00Z',
    likesCount: 760,
    commentsCount: 39,
    aspectRatio: '1:1',
    tags: ['#KitKatWaffle', '#ChocolateFix', '#HappyBeginningMogappair'],
    locationName: 'Pari Salai, Mogappair East',
  },
  {
    id: 'ig-reel-sep-15',
    url: 'https://www.instagram.com/reel/C_8-2K1vNxL/',
    type: 'REEL',
    thumbnailUrl: '/images/lava-cake.jpg',
    caption: 'The moment of truth: cutting into our 70% dark Belgian molten choco lava cake. Look at that glorious warm center! 🌋🤤',
    publishedAt: '2026-09-15T19:20:00Z',
    likesCount: 2890,
    commentsCount: 164,
    viewsCount: '58.2K',
    aspectRatio: '9:16',
    tags: ['#ChocoLava', '#MoltenCake', '#ChocolatePorn', '#HappyBeginning'],
    locationName: 'Mogappair East Kitchen',
  },
  {
    id: 'ig-carousel-sep-02',
    url: 'https://www.instagram.com/p/C_Z73MvO0pQ/',
    type: 'CAROUSEL',
    thumbnailUrl: '/images/gallery-1.jpg',
    carouselImages: [
      '/images/gallery-1.jpg',
      '/images/gallery-2.jpg',
      '/images/gallery-3.jpg',
    ],
    caption: 'Evening counter vibes at Pari Salai! Thank you Mogappair for making us your favorite post-dinner sweet spot every single night. 💛✨',
    publishedAt: '2026-09-02T21:10:00Z',
    likesCount: 1340,
    commentsCount: 88,
    aspectRatio: '4:5',
    tags: ['#MogappairVibes', '#HappyBeginning', '#ChennaiFoodScene'],
    locationName: 'Happy Beginning • Mogappair East',
  },
  {
    id: 'ig-image-aug-20',
    url: 'https://www.instagram.com/p/C-4a9BvM2xK/',
    type: 'IMAGE',
    thumbnailUrl: '/images/creme-brulee.jpg',
    caption: 'Torching the golden caramelized sugar crust on our classic vanilla bean Crème Brûlée. That satisfying crack sound never gets old. 🔥🥄',
    publishedAt: '2026-08-20T17:00:00Z',
    likesCount: 910,
    commentsCount: 45,
    aspectRatio: '1:1',
    tags: ['#CremeBrulee', '#FrenchDessert', '#ArtisanPatisserie'],
    locationName: 'Mogappair East Counter',
  },
  {
    id: 'ig-reel-aug-08',
    url: 'https://www.instagram.com/reel/C-aq2KvP9zT/',
    type: 'REEL',
    thumbnailUrl: '/images/kunafa.jpg',
    caption: 'Crunchy golden spun kataifi pastry stuffed with hot stretchy cheese and soaked in orange blossom honey. Royal Turkish Cheese Kunafa live at Happy Beginning! 🧀🍯',
    publishedAt: '2026-08-08T18:30:00Z',
    likesCount: 3200,
    commentsCount: 198,
    viewsCount: '64.9K',
    aspectRatio: '9:16',
    tags: ['#Kunafa', '#CheeseKunafa', '#TurkishDesserts', '#HappyBeginning'],
    locationName: 'Mogappair East, Chennai',
  },
  {
    id: 'ig-carousel-jul-22',
    url: 'https://www.instagram.com/p/C9w23L1vNxL/',
    type: 'CAROUSEL',
    thumbnailUrl: '/images/strawberry-shake.jpg',
    carouselImages: [
      '/images/strawberry-shake.jpg',
      '/images/biscoff-shake.jpg',
      '/images/oreo-shake.jpg',
    ],
    caption: 'Beat the Chennai heat with our gourmet thickshake lineup: Farm Strawberry Swirl, Lotus Biscoff Cream, and Oreo Thunder Blizzard. Churned extra thick! 🥤❄️',
    publishedAt: '2026-07-22T15:45:00Z',
    likesCount: 1040,
    commentsCount: 52,
    aspectRatio: '4:5',
    tags: ['#GourmetShakes', '#Thickshakes', '#SummerCoolers', '#HappyBeginning'],
    locationName: 'Pari Salai, Mogappair East',
  },
  {
    id: 'ig-image-jul-05',
    url: 'https://www.instagram.com/p/C9FL2MvO0pQ/',
    type: 'IMAGE',
    thumbnailUrl: '/images/tiramisu.jpg',
    caption: 'Espresso-soaked ladyfingers folded into whipped mascarpone sabayon and dusted with Dutch cocoa powder. Classic Italian Tiramisu done right. ☕🍰',
    publishedAt: '2026-07-05T16:20:00Z',
    likesCount: 820,
    commentsCount: 38,
    aspectRatio: '1:1',
    tags: ['#Tiramisu', '#ItalianDessert', '#CoffeeLovers'],
    locationName: 'Happy Beginning',
  },
  {
    id: 'ig-reel-jun-18',
    url: 'https://www.instagram.com/reel/C8W9v1vM7oX/',
    type: 'REEL',
    thumbnailUrl: '/assets/menu/waffles/Oreo_waffle_with_creamy_drizzle_27318601.jpg',
    caption: 'Triple chocolate overload on a waffle stick! Perfect handheld sweet treat while you stroll Pari Salai. 🍫🚶‍♂️ Grab yours hot!',
    publishedAt: '2026-06-18T18:15:00Z',
    likesCount: 2450,
    commentsCount: 110,
    viewsCount: '49.1K',
    aspectRatio: '9:16',
    tags: ['#StickWaffles', '#HandheldDessert', '#MogappairFoodies'],
    locationName: 'Opp. A2B, Pari Salai',
  },
]
