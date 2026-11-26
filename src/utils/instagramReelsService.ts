import { instagramData, InstagramReelRecord } from '../data/instagramData'

export interface ReelDisplayData extends InstagramReelRecord {
  shortcode: string
  embedUrl: string
  videoUrl: string
  coverImage: string
  thumbnailUrl: string
  caption: string
  author: string
  rotationDeg: number
  offsetY: number
}

// Metadata for all 15 authentic Instagram Reels: real default cover images and captions from Instagram
export const REEL_METADATA: Record<number, { coverImage: string; caption: string; author: string }> = {
  1: {
    coverImage: '/assets/instagram/reel_1.jpg',
    caption: 'If you love sugar then this is your heaven fr !! 😭🥰 #fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp #tamil #chennai #ᴠɪʀᴀʟᴘᴏsᴛ #explorepage',
    author: '@subaa_irl',
  },
  2: {
    coverImage: '/assets/instagram/reel_2.jpg',
    caption: 'Stop scrolling! 🛑 Chennai’s 1st ever BOWL CAKES have officially landed in Mogappair! 🥣🍰 🏆 Original Bowl Cake Creators in Chennai. 🍫 Premium Belgian & Triple Chocolate blends. 🧇 Freshly made Waffles & Mini Pancakes. 📍 Find us at: Block 10, Pari Salai, Mogappair East. 📞 Order/Enquire: 90804 88727 #bowlcake #mogappairfoodies #chennaidesserts #chocolateoverload #dessertlovers',
    author: '@happybeginning_',
  },
  3: {
    coverImage: '/assets/instagram/reel_3.jpg',
    caption: 'Chennai best bowl cake🧇🍨💗 Happy beginning 📍Location: Block 10, Pari salai, opposite Mogappair east bus stand Timings: 12:30 pm - 10:30 pm Follow me for more videos : #chennai #tamil #bowlcake #waffle #pancakes',
    author: '@_kanmani06__',
  },
  4: {
    coverImage: '/assets/instagram/reel_4.jpg',
    caption: 'Bowl Cake just starting from 120rs ❤️ !! Waffle at 49rs 😌 Pancakes available at different flavours 💕💕 So try @happybeginning_ 🫂 Follow @_shakthisivaranjani_ ❤️ #mogappair #bowlcake #waffles #pancakes',
    author: '@_shakthisivaranjani_',
  },
  5: {
    coverImage: '/assets/instagram/reel_5.jpg',
    caption: '😍 From @happybeginning_ , Mogappair ❤️🌟 | The Best Dessert Spot Buddy 😍👌 (Desserts, Dessert Lovers, Best Desserts, Best Dessert Spots In Chennai, Chocolate, Chocolate Lovers, Best Chocolate In Chennai)',
    author: '@akash__sahaya',
  },
  6: {
    coverImage: '/assets/instagram/reel_6.jpg',
    caption: 'Stop scrolling! 🛑 You cannot call yourself a true Chennai foodie if you haven\'t tried this yet. We just checked out Happy Beginning in Mogappair East, and they are officially serving Chennai’s 1st Bowl Cake! 🤯🥣 Imagine a hot, fluffy cake base completely drowned in pools of premium melted chocolate, wafer rolls, and M&Ms. 🔥 Waffles on a stick for JUST ₹49/- 🥞 Fluffy Mini Pancakes loaded with white and dark chocolate sauces. 📍 Happy Beginning | Mogappair East, Chennai',
    author: '@happybeginning_',
  },
  7: {
    coverImage: '/assets/instagram/reel_7.jpg',
    caption: 'Dessert therapy > everything else 🤍 Location : @happybeginning_ #desserts #SweetTooth #DessertReel #Foodstagram',
    author: '@yoshworks.in',
  },
  8: {
    coverImage: '/assets/instagram/reel_8.jpg',
    caption: 'Unlocking a new dessert heaven! 🚨 Visited Happy Beginning and their menu is insane. The Signature Bowl Cake: A literal lake of dark, milk, and white chocolate over soft cake. Waffle On A Stick: Perfectly crispy, dipped, and loaded with chocochips. Mini Pancakes: Fluffy bite-sized pockets of pure joy. 📍 Saved this reel? Now go share it with the squad and plan your next sugar rush! #desserts #viralreels #chennaifood',
    author: '@life_of_shahistha',
  },
  9: {
    coverImage: '/assets/instagram/reel_9.jpg',
    caption: '❤️🍫 ”HAPPY BEGINNING” – DESSERT PARADISE IN CHENNAI! 😍✨ 🤤 Craving something sweet? I just found one of Chennai’s most affordable & budget-friendly dessert spots, and trust me, every dessert lover needs to visit! 🍰🧇 🥣 Tamil Nadu’s First Bowl Cakes 🍫 Rich, premium desserts at pocket-friendly prices ✨ Perfect spot for dessert dates & sweet cravings 📍 LOCATION: Happy Beginning — Mogappair, Chennai',
    author: '@angel_sweetdoll',
  },
  10: {
    coverImage: '/assets/instagram/reel_10.jpg',
    caption: 'Craving cake but bored of the usual? 👀 Here’s a sweeter way to treat yourself! 🤤✨ 🥣 Fresh Bowl Cakes 🍫 Rich • Creamy • Delicious 💕 Made to satisfy your sweet cravings 🎂 Perfect for celebrations or a quick dessert fix! One spoon might turn into the whole bowl. 😋 📞 Order Now: 90804 88727 📍 Mogappair East, Chennai Happy Beginning – Happiness Served in Every Bowl! 💖',
    author: '@happybeginning_',
  },
  11: {
    coverImage: '/assets/instagram/reel_11.jpg',
    caption: '🤩 Chennai’s Trending Bowl Cake 🤩 📍 Block 10, Block 10, Pari Salai, Mogappair East, Chennai, Tamil Nadu 600037 #ChennaiFoodies #ChennaiFood #mogappair #BudgetFood #dessert',
    author: '@aravind__vlogs',
  },
  12: {
    coverImage: '/assets/instagram/reel_12.jpg',
    caption: 'Share this reel to your dessert lover friends 🙌🏻🔥 #foryou #foryoupage #explore #trending #chennai',
    author: '@with._.shaims',
  },
  13: {
    coverImage: '/assets/instagram/reel_13.jpg',
    caption: 'Chennai’s 1st kunafa Bowl cake 🍨😋 Happy Beginning Mogappair Follow @sanjana_the_explorer for more ✅ #desserts #sanjanatheexplorer #kunafa #mogappaireast',
    author: '@sanjana_the_explorer',
  },
  14: {
    coverImage: '/assets/instagram/reel_14.jpg',
    caption: '🍫🔥 CHENNAI FOODIES, YOUR NEXT CRAVING SPOT IS HERE! 😍 Sweet cravings? 🧁 Chocolate overload? 🍫 Or a refreshing drink? 🥤 We\'ve got something delicious waiting for YOU! 🤩 ✨ Delicious Bowl Cakes 🍫 Chocolate-Loaded Treats 🥤 Refreshing Cool Drinks 😋 Irresistible Flavours 💥 Tasty Treats | Happy Moments | Ultimate Cravings! 📍 HAPPY BEGINNING – MOGAPPAIR, CHENNAI',
    author: '@happybeginning_',
  },
  15: {
    coverImage: '/assets/instagram/reel_15.jpg',
    caption: '199rs bowl cake ahh 😋‼️‼️ Follow for more videos @elai_potachu (anna nagar, mogappair, tamil nadu, Chennai, food, dessert, cake lover\'s night foodies) #elaipotachu #foodblogger #fooding #foodie #desserts',
    author: '@elai_potachu',
  },
}

export function extractShortcode(url: string): string {
  const match = url.match(/reel\/([A-Za-z0-9_-]+)/)
  return match ? match[1] : ''
}

export function getEmbedUrl(url: string): string {
  const shortcode = extractShortcode(url)
  return shortcode ? `https://www.instagram.com/reel/${shortcode}/embed/` : url
}

export function getAllReelDisplayData(): ReelDisplayData[] {
  return instagramData.reels.map((reel) => {
    const meta = REEL_METADATA[reel.id] || {
      coverImage: `/assets/instagram/reel_${reel.id}.jpg`,
      caption: 'Happy Beginning • Freshly Crafted Artisan Dessert Reel',
      author: '@happybeginning_',
    }
    const shortcode = extractShortcode(reel.url)
    return {
      ...reel,
      shortcode,
      embedUrl: getEmbedUrl(reel.url),
      videoUrl: `/assets/instagram/reel_${reel.id}.mp4`,
      coverImage: meta.coverImage,
      thumbnailUrl: meta.coverImage, // use the default cover image from Instagram
      caption: meta.caption,
      author: meta.author,
      rotationDeg: 0, // strictly 0 rotation (straight cards)
      offsetY: 0,
    }
  })
}

/**
 * Doubly Linked Circular List Traversal
 * First element prev -> Last element
 * Last element next -> First element
 */
export function getCircularNextReel(currentId: number, reels: ReelDisplayData[]): ReelDisplayData {
  if (reels.length === 0) throw new Error('No reels available')
  const currentIndex = reels.findIndex((r) => r.id === currentId)
  if (currentIndex === -1) return reels[0]
  const nextIndex = (currentIndex + 1) % reels.length
  return reels[nextIndex]
}

export function getCircularPrevReel(currentId: number, reels: ReelDisplayData[]): ReelDisplayData {
  if (reels.length === 0) throw new Error('No reels available')
  const currentIndex = reels.findIndex((r) => r.id === currentId)
  if (currentIndex === -1) return reels[reels.length - 1]
  const prevIndex = (currentIndex - 1 + reels.length) % reels.length
  return reels[prevIndex]
}
