export interface MenuItem {
  id: string
  name: string
  category: 'bowl-cakes' | 'choco-laban' | 'truffle-delight' | 'waffles' | 'stick-waffles' | 'mini-pancakes'
  price: number
  priceDisplay: string
  description: string
  image: string
  transparent?: string
  badge?: 'Bestseller' | 'Must Try' | 'House Signature' | 'Classic' | 'Popular'
  pieces?: string
}

export interface MenuCategory {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  startingPrice: string
  badge: string
  coverImage: string
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'bowl-cakes',
    slug: 'bowl-cakes',
    title: 'Layered Bowl Cakes',
    tagline: 'Layers of soft cake, fresh cream and chocolate toppings',
    description: 'A 500 ml bowl of pure indulgence. Soft sponge cake, rich chocolate ganache, whipped creams and crunchy biscuits — made to be eaten with a spoon.',
    startingPrice: '₹120',
    badge: 'Signature Format',
    coverImage: '/assets/menu/bowl-cakes/signature_bowl_cake.png',
  },
  {
    id: 'choco-laban',
    slug: 'choco-laban',
    title: 'Choco Laban Bowls',
    tagline: 'Creamy bowls of cake, velvety chocolate and roasted kunafa',
    description: 'The viral dessert sensation: velvety cream, soft cake, melted chocolate, and roasted crunchy kunafa layers in one lavish bowl.',
    startingPrice: '₹199',
    badge: 'Trending & Viral',
    coverImage: '/assets/menu/choco-laban/pista_nutella_dream.png',
  },
  {
    id: 'truffle-delight',
    slug: 'truffle-delight-brownie-cups',
    title: 'Truffle Delight Brownie Cups',
    tagline: 'Rich, layered brownie dessert cups for intense chocolate lovers',
    description: 'Fudgy artisanal brownies layered with Belgian ganache, cookie butter, Nutella, and chocolate crisps, served in ready-to-spoon dessert cups.',
    startingPrice: '₹159',
    badge: 'Chocolate Heaven',
    coverImage: '/assets/menu/truffle-delight/triple_choco_delight.png',
  },
  {
    id: 'waffles',
    slug: 'waffles',
    title: 'Chocolate Loaded Waffles',
    tagline: 'Freshly baked golden Belgian waffles with premium toppings',
    description: 'Crisp exterior, warm fluffy pockets inside, drenched in warm Belgian chocolate, Nutella, Lotus Biscoff, or pistachio cream.',
    startingPrice: '₹89',
    badge: 'Freshly Baked',
    coverImage: '/assets/menu/pastry/belgium_waffle.png',
  },
  {
    id: 'stick-waffles',
    slug: 'stick-waffles-mini-pancakes',
    title: 'Stick Waffles & Mini Pancakes',
    tagline: 'Easy to share, easy to carry, bite-sized sweet delights',
    description: 'Single-serve waffles on sticks and 8 or 12-piece fluffy bite-sized mini pancakes with decadent chocolate drizzles.',
    startingPrice: '₹49',
    badge: 'Street Style & Shareable',
    coverImage: '/assets/menu/pastry/mini_pancakes.png',
  },
]

export const BOWL_CAKE_ITEMS: MenuItem[] = [
  {
    id: 'bc-signature',
    name: 'Signature Bowl Cake',
    category: 'bowl-cakes',
    price: 220,
    priceDisplay: '₹220',
    description: 'Our house signature layered cake bowl — the ultimate blend of sponge, rich creams, premium chocolate ganache and secret crunch.',
    image: '/assets/menu/bowl-cakes/signature_bowl_cake.png',
    transparent: '/assets/best_seller/signature_bowl_cake-transparent.png',
    badge: 'House Signature',
  },
  {
    id: 'bc-trippy-triple',
    name: 'Trippy Triple Chocolate',
    category: 'bowl-cakes',
    price: 160,
    priceDisplay: '₹160',
    description: 'Brings white, milk and dark chocolate together over soft cake layers for a balanced, harmonious chocolate high.',
    image: '/assets/menu/bowl-cakes/trippy_triple_chocolate.png',
    transparent: '/assets/best_seller/trippy_triple_chocolate-transparent-bg.png',
    badge: 'Bestseller',
  },
  {
    id: 'bc-belgium',
    name: 'Belgium Bowl Cake',
    category: 'bowl-cakes',
    price: 140,
    priceDisplay: '₹140',
    description: 'A Belgian-style chocolate bowl featuring authentic European cocoa cream and moist chocolate sponge.',
    image: '/assets/menu/bowl-cakes/belgium.png',
    badge: 'Bestseller',
  },
  {
    id: 'bc-swiss-roll',
    name: 'Swiss Roll Bowl Cake',
    category: 'bowl-cakes',
    price: 120,
    priceDisplay: '₹120',
    description: 'Layers of delicate rolled sponge cake, sweet cream, and glossy chocolate toppings.',
    image: '/assets/menu/bowl-cakes/swiss_roll.png',
  },
  {
    id: 'bc-strawberry',
    name: 'Strawberry Bowl Cake',
    category: 'bowl-cakes',
    price: 140,
    priceDisplay: '₹140',
    description: 'Layers of soft vanilla sponge, fragrant strawberry fruit cream, and ruby glaze.',
    image: '/assets/menu/bowl-cakes/strawberry.png',
  },
  {
    id: 'bc-blueberry',
    name: 'Blueberry Bowl Cake',
    category: 'bowl-cakes',
    price: 150,
    priceDisplay: '₹150',
    description: 'Tangy-sweet wild blueberry compote and velvety whipped cream over moist sponge.',
    image: '/assets/menu/bowl-cakes/blueberry.png',
  },
  {
    id: 'bc-dbc',
    name: 'Death By Chocolate (DBC)',
    category: 'bowl-cakes',
    price: 170,
    priceDisplay: '₹170',
    description: 'A rich dark chocolate cake bowl with intense cocoa fudge, dark chocolate chips, and ganache.',
    image: '/assets/menu/bowl-cakes/death_by_chocolate.png',
    badge: 'Must Try',
  },
  {
    id: 'bc-oreo-thunder',
    name: 'Oreo Thunder',
    category: 'bowl-cakes',
    price: 180,
    priceDisplay: '₹180',
    description: 'Crushed dark Oreo cookies layered with sweet vanilla cream and chocolate sponge.',
    image: '/assets/menu/bowl-cakes/oreo_thunder.png',
  },
  {
    id: 'bc-kitkat-burst',
    name: 'KitKat Burst',
    category: 'bowl-cakes',
    price: 180,
    priceDisplay: '₹180',
    description: 'Packed with crispy KitKat wafer bars, rich chocolate drizzle, and fluffy chocolate cream.',
    image: '/assets/menu/bowl-cakes/kitkat_burst.png',
  },
  {
    id: 'bc-kinder-surprise',
    name: 'Kinder Surprise',
    category: 'bowl-cakes',
    price: 190,
    priceDisplay: '₹190',
    description: 'Silky smooth hazelnut-infused milk cream and white chocolate blend inspired by Kinder.',
    image: '/assets/menu/bowl-cakes/kinder_surprise.png',
    transparent: '/assets/best_seller/kinder_surprise-transparent-bg.png',
    badge: 'Bestseller'
  },
  {
    id: 'bc-nutella',
    name: 'Nutella Bowl Cake',
    category: 'bowl-cakes',
    price: 200,
    priceDisplay: '₹200',
    description: 'Generously loaded with authentic creamy Ferrero Nutella spread, cocoa cream, and roasted hazelnut hints.',
    image: '/assets/menu/bowl-cakes/nutella.png',
    badge: 'Popular',
  },
]

export const CHOCO_LABAN_ITEMS: MenuItem[] = [
  {
    id: 'cl-pista-nutella',
    name: 'Pista Nutella Dream',
    category: 'choco-laban',
    price: 299,
    priceDisplay: '₹299',
    description: 'Our top signature laban bowl: pure pistachio cream, velvety Nutella, soft cake, and crispy buttered kunafa.',
    image: '/assets/menu/choco-laban/pista_nutella_dream.png',
    transparent: '/assets/best_seller/pista_nutella_dream-transparent.png',
    badge: 'Must Try',
  },
  {
    id: 'cl-triple-addiction',
    name: 'Triple Addiction Laban',
    category: 'choco-laban',
    price: 269,
    priceDisplay: '₹269',
    description: 'Triple chocolate layers (dark, milk, white) flowing over creamy laban, cake, and roasted golden kunafa.',
    image: '/assets/menu/choco-laban/triple_addiction.png',
    transparent: '/assets/best_seller/triple_addiction-transparent.png',
    badge: 'Bestseller',
  },
  {
    id: 'cl-kinder-cloud',
    name: 'Kinder Cloud Laban',
    category: 'choco-laban',
    price: 279,
    priceDisplay: '₹279',
    description: 'A cloud of silky hazelnut milk chocolate, creamy laban custard, soft cake, and crisp kunafa.',
    image: '/assets/menu/choco-laban/kinder_cloud.png',
  },
  {
    id: 'cl-belgian-bliss',
    name: 'Belgian Bliss Laban',
    category: 'choco-laban',
    price: 249,
    priceDisplay: '₹249',
    description: 'Smooth Belgian chocolate ganache paired with fragrant laban cream and crunchy kunafa shreds.',
    image: '/assets/menu/choco-laban/belgian_bliss.png',
  },
  {
    id: 'cl-snow-bliss',
    name: 'Snow Bliss Laban',
    category: 'choco-laban',
    price: 199,
    priceDisplay: '₹199',
    description: 'Lush white chocolate cream, delicate cake sponge, and roasted kunafa for a silky sweet finish.',
    image: '/assets/menu/choco-laban/snow_bliss.png',
  },
]

export const TRUFFLE_DELIGHT_ITEMS: MenuItem[] = [
  {
    id: 'td-hb-signature',
    name: 'HB Signature Delight',
    category: 'truffle-delight',
    price: 259,
    priceDisplay: '₹259',
    description: 'Our premier dessert cup — supreme brownie foundation, multi-layer chocolate infusions, and gourmet toppings.',
    image: '/assets/menu/truffle-delight/hb_signature_delight.png',
    badge: 'House Signature',
  },
  {
    id: 'td-triple-choco',
    name: 'Triple Choco Delight',
    category: 'truffle-delight',
    price: 209,
    priceDisplay: '₹209',
    description: 'Layered triple-chocolate brownie cup with dark, milk, and white ganache. The customer favourite.',
    image: '/assets/menu/truffle-delight/triple_choco_delight.png',
    transparent: '/assets/best_seller/triple_choco_delight-transparent.png',
    badge: 'Bestseller',
  },
  {
    id: 'td-rich-biscoff',
    name: 'Rich Biscoff Delight',
    category: 'truffle-delight',
    price: 239,
    priceDisplay: '₹239',
    description: 'Spiced Belgian Lotus Biscoff cookie spread layered with warm chocolate brownie and biscuit crumbs.',
    image: '/assets/menu/truffle-delight/rich_biscoff_delight.png',
    badge: 'Must Try',
  },
  {
    id: 'td-nutella',
    name: 'Nutella Delight',
    category: 'truffle-delight',
    price: 229,
    priceDisplay: '₹229',
    description: 'Rich brownie cubes saturated with pure melted Nutella spread and crunchy roasted hazelnuts.',
    image: '/assets/menu/truffle-delight/nutella_delight.png',
  },
  {
    id: 'td-crispy',
    name: 'Crispy Delight',
    category: 'truffle-delight',
    price: 219,
    priceDisplay: '₹219',
    description: 'Fudgy brownie base topped with crunchy wafer pearls and cascading milk chocolate.',
    image: '/assets/menu/truffle-delight/cripsy_delight.png',
  },
  {
    id: 'td-dbc',
    name: 'DBC Delight',
    category: 'truffle-delight',
    price: 199,
    priceDisplay: '₹199',
    description: 'Death By Chocolate brownie cup with dense dark chocolate truffles and bittersweet ganache.',
    image: '/assets/menu/truffle-delight/dbc_delight.png',
  },
  {
    id: 'td-belgium',
    name: 'Belgium Delight',
    category: 'truffle-delight',
    price: 179,
    priceDisplay: '₹179',
    description: 'Classic Belgian chocolate truffle cup made with rich 55% cocoa fudge and tender brownie.',
    image: '/assets/menu/truffle-delight/belgium_delight.png',
  },
  {
    id: 'td-white',
    name: 'White Delight',
    category: 'truffle-delight',
    price: 159,
    priceDisplay: '₹159',
    description: 'Velvety sweet white chocolate ganache draped over chilled chocolate fudge brownie cake.',
    image: '/assets/menu/truffle-delight/white_delight.png',
  },
]

export const WAFFLE_ITEMS: MenuItem[] = [
  {
    id: 'wf-belgium',
    name: 'Belgium Chocolate Waffle',
    category: 'waffles',
    price: 89,
    priceDisplay: '₹89',
    description: 'Freshly pressed golden Belgian waffle smothered in molten Belgian milk chocolate.',
    image: '/assets/menu/waffles/Chocolate_drizzle_on_waffle_63cd2831.jpg',
    transparent: '/assets/best_seller/Chocolate_drizzle_on_waffle_63cd2831-transparent.png',
    badge: 'Bestseller',
  },
  {
    id: 'wf-lotus-biscoff',
    name: 'Lotus Biscoff Waffle',
    category: 'waffles',
    price: 159,
    priceDisplay: '₹159',
    description: 'Warm crisp waffle coated in caramelised Lotus speculoos spread and crunchy biscuit crumbles.',
    image: '/assets/menu/waffles/Biscoff_waffle_on_white_surface_3899d47c.jpg',
    badge: 'Must Try',
  },
  {
    id: 'wf-naked-nutella',
    name: 'Naked Nutella Waffle',
    category: 'waffles',
    price: 129,
    priceDisplay: '₹129',
    description: 'Generously coated with warm, pure Nutella hazelnut spread across every deep waffle pocket.',
    image: '/assets/menu/waffles/Nutella_drizzled_over_golden_waffle_88665e99.jpg',
  },
  {
    id: 'wf-rich-pistachio',
    name: 'Rich Pistachio Waffle',
    category: 'waffles',
    price: 169,
    priceDisplay: '₹169',
    description: 'Creamy artisanal pistachio spread with roasted pistachio slivers on a hot waffle.',
    image: '/assets/menu/waffles/Pistachio_waffle_on_white_surface_fb7ea8e8.jpg',
  },
  {
    id: 'wf-kinder-surprise',
    name: 'Kinder Surprise Waffle',
    category: 'waffles',
    price: 169,
    priceDisplay: '₹169',
    description: 'Silky hazelnut milk cream and white chocolate drizzle topped with Kinder pieces.',
    image: '/assets/menu/waffles/Kinder_chocolate_waffle_on_surface_3ea43470.jpg',
  },
  {
    id: 'wf-dark-choco',
    name: 'Dark Chocolate Waffle',
    category: 'waffles',
    price: 89,
    priceDisplay: '₹89',
    description: 'For pure cocoa lovers: robust bittersweet dark chocolate sauce on a crisp waffle.',
    image: '/assets/menu/waffles/Dark_chocolate_waffle_with_drizzle_1ed8f6fe.jpg',
  },
  {
    id: 'wf-white-choco',
    name: 'White Chocolate Waffle',
    category: 'waffles',
    price: 89,
    priceDisplay: '₹89',
    description: 'Sweet and creamy melted white chocolate dripping into hot golden waffle pockets.',
    image: '/assets/menu/waffles/White_chocolate_waffle_drizzled_81ca5ffc.jpg',
  },
  {
    id: 'wf-strawberry',
    name: 'Strawberry Waffle',
    category: 'waffles',
    price: 89,
    priceDisplay: '₹89',
    description: 'Sweet strawberry compote and fruit drizzle with creamy white chocolate accents.',
    image: '/assets/menu/waffles/Strawberry_waffle_on_white_surface_f23ee91b.jpg',
  },
  {
    id: 'wf-blueberry',
    name: 'Blueberry Waffle',
    category: 'waffles',
    price: 109,
    priceDisplay: '₹109',
    description: 'Lush tart-sweet blueberry fruit reduction with silky white chocolate topping.',
    image: '/assets/menu/waffles/Blueberry_waffle_with_drizzle_054e9b81.jpg',
  },
  {
    id: 'wf-trippy-triple',
    name: 'Trippy Triple Chocolate Waffle',
    category: 'waffles',
    price: 119,
    priceDisplay: '₹119',
    description: 'Dressed with three distinct chocolates: dark, milk, and white chocolate swirls.',
    image: '/assets/menu/waffles/Chocolate_waffle_on_white_surface_985a8ca4.jpg',
  },
  {
    id: 'wf-double-choco',
    name: 'Double Chocolate Waffle',
    category: 'waffles',
    price: 119,
    priceDisplay: '₹119',
    description: 'A classic union of Belgian dark and creamy milk chocolate.',
    image: '/assets/menu/waffles/Chocolate_waffle_on_white_surface_0fde9875.jpg',
  },
  {
    id: 'wf-oreo-thunder',
    name: 'Oreo Thunder Waffle',
    category: 'waffles',
    price: 139,
    priceDisplay: '₹139',
    description: 'Crushed Oreo cookie crumble, sweet cream, and chocolate fudge.',
    image: '/assets/menu/waffles/Oreo_waffle_with_creamy_drizzle_27318601.jpg',
  },
  {
    id: 'wf-kitkat-heaven',
    name: 'KitKat Heaven Waffle',
    category: 'waffles',
    price: 139,
    priceDisplay: '₹139',
    description: 'Crispy KitKat wafer pieces and milk chocolate sauce over golden waffle.',
    image: '/assets/menu/waffles/Kitkat_waffle_on_white_surface_4c7a36dc.jpg',
  },
  {
    id: 'wf-rainbow-punch',
    name: 'Rainbow Punch Waffle',
    category: 'waffles',
    price: 149,
    priceDisplay: '₹149',
    description: 'Vibrant colourful rainbow sprinkles over sweet white chocolate and strawberry drizzle.',
    image: '/assets/menu/waffles/Rainbow_Punch_waffle_on_surface_cfc565fa.jpg',
  },
]

export const STICK_WAFFLE_ITEMS: MenuItem[] = [
  {
    id: 'sw-classics',
    name: 'Classic Stick Waffles',
    category: 'stick-waffles',
    price: 49,
    priceDisplay: '₹49 each',
    description: 'Single waffle on a stick: Dark Chocolate, Belgium Chocolate, White Chocolate, Strawberry, or Blueberry.',
    image: '/assets/menu/pastry/stick_waffle.png',
    badge: 'Classic',
  },
  {
    id: 'sw-premium',
    name: 'Premium Stick Waffles',
    category: 'stick-waffles',
    price: 79,
    priceDisplay: '₹79 each',
    description: 'Trippy Triple Chocolate, Double Chocolate, Naked Nutella, Oreo Thunder, KitKat Heaven, Rainbow Punch.',
    image: '/assets/menu/pastry/stick_waffle.png',
  },
  {
    id: 'sw-signature',
    name: 'Signature HB Stick Waffles',
    category: 'stick-waffles',
    price: 95,
    priceDisplay: '₹95 each',
    description: 'Lotus Biscoff, Rich Pistachio, or Kinder Surprise on a handy take-away stick.',
    image: '/assets/menu/pastry/stick_waffle.png',
    badge: 'Must Try',
  },
]

export const MINI_PANCAKE_ITEMS: MenuItem[] = [
  {
    id: 'mp-classics',
    name: 'Classic Mini Pancakes',
    category: 'mini-pancakes',
    price: 99,
    priceDisplay: '₹99 (8 pcs) / ₹139 (12 pcs)',
    description: 'Bite-sized fluffy pancakes in Dark Choco, Belgium Choco, White Choco, Strawberry, or Blueberry.',
    image: '/assets/menu/pastry/mini_pancakes.png',
    pieces: '8 or 12 pcs',
  },
  {
    id: 'mp-premium',
    name: 'Premium Mini Pancakes',
    category: 'mini-pancakes',
    price: 129,
    priceDisplay: '₹129 (8 pcs) / ₹159 (12 pcs)',
    description: 'Flavours: Trippy Triple Chocolate, Double Chocolate, Naked Nutella, Oreo Thunder, KitKat, Rainbow Punch.',
    image: '/assets/menu/pastry/mini_pancakes.png',
    pieces: '8 or 12 pcs',
    badge: 'Popular',
  },
  {
    id: 'mp-signature',
    name: 'Signature HB Mini Pancakes',
    category: 'mini-pancakes',
    price: 149,
    priceDisplay: '₹149 (8 pcs) / ₹179 (12 pcs)',
    description: 'Loaded with Lotus Biscoff, Rich Pistachio, or Kinder Surprise with chocolate drizzle.',
    image: '/assets/menu/pastry/mini_pancakes.png',
    pieces: '8 or 12 pcs',
    badge: 'Must Try',
  },
]

export const ALL_MENU_ITEMS: MenuItem[] = [
  ...BOWL_CAKE_ITEMS,
  ...CHOCO_LABAN_ITEMS,
  ...TRUFFLE_DELIGHT_ITEMS,
  ...WAFFLE_ITEMS,
  ...STICK_WAFFLE_ITEMS,
  ...MINI_PANCAKE_ITEMS,
]

export const BESTSELLER_ITEMS: MenuItem[] = [
  BOWL_CAKE_ITEMS.find((i) => i.id === 'bc-trippy-triple')!,
  BOWL_CAKE_ITEMS.find((i) => i.id === 'bc-kinder-surprise')!,
  BOWL_CAKE_ITEMS.find((i) => i.id === 'bc-signature')!,
  CHOCO_LABAN_ITEMS.find((i) => i.id === 'cl-pista-nutella')!,
  TRUFFLE_DELIGHT_ITEMS.find((i) => i.id === 'td-triple-choco')!,
  CHOCO_LABAN_ITEMS.find((i) => i.id === 'cl-triple-addiction')!,
  WAFFLE_ITEMS.find((i) => i.id === 'wf-belgium')!,
]

export const SHOP_INFO = {
  name: 'Happy Beginning',
  legalName: 'Happy Beginning Desserts',
  tagline: 'A Sweet Start to Every Moment',
  secondaryTagline: 'Happiness in every bite',
  description: 'Happy Beginning is a dessert shop at Block 10, Pari Salai, Mogappair East, Chennai 600037, founded by Ambika and Hari Haran. It serves layered bowl cakes, waffles, Truffle Delight brownie cups, Choco Laban bowls, and mini pancakes.',
  founders: 'Ambika and Hari Haran',
  address: 'Block 10, Pari Salai, Mogappair East, Chennai, Tamil Nadu 600037',
  landmark: 'Near 7H bus depot, opposite A2B',
  hours: '2:00 PM – 11:00 PM (Daily)',
  phonePrimary: '+91 90804 88727',
  phoneSecondary: '+91 89256 21118',
  phoneCall: '+919080488727',
  phoneCallSecondary: '+918925621118',
  whatsappUrl: 'https://wa.me/919080488727?text=Hi%20Happy%20Beginning,%20I%20would%20like%20to%20order%20desserts!',
  swiggyUrl: 'https://www.swiggy.com/restaurants/chennai/mogappair/happy-beggining-1365735/dineout',
  zomatoUrl: 'https://www.zomato.com/chennai/happy-beginning-mogappair',
  districtUrl: 'https://www.district.in/dining/chennai/happy-beginning-mogappair?srsltid=AYCX9vJFcYBmfOGHMGW4rmgu2YazUPZxjUB04JsqQTJpb4OgR87fiUCi',
  googleMapsUrl: 'https://maps.app.goo.gl/t3ZAYPpnEd7YYXoL9',
  instagramUrl: 'https://www.instagram.com/happybeginning_',
  deliveryNote: 'Take away from our Mogappair East shop or order online via Swiggy, Zomato, and District.',
  inStorePriceNote: 'Prices shown are in-store prices in rupees; prices on Zomato and District may differ.',
  allergenNote: 'Our desserts may contain wheat or gluten, milk, soy and nuts including pistachio and hazelnut. Some items may contain egg. Please ask our team before ordering if you have an allergy.',
  parcelSafeTip: 'Ask for Parcel-Safe Chocolate when you take desserts away for the freshest taste on the go.',
}

export interface FAQItem {
  question: string
  answer: string
}

export const FAQ_LIST: FAQItem[] = [
  {
    question: 'Where is Happy Beginning located?',
    answer: 'Happy Beginning is located at Block 10, Pari Salai, Mogappair East, Chennai 600037, near the 7H bus depot and opposite A2B. We serve dessert lovers across Mogappair, Nolambur, Padi, and Anna Nagar with takeaway from our shop and online ordering.',
  },
  {
    question: 'What are Happy Beginning’s opening hours?',
    answer: 'Happy Beginning is open every day from 2:00 PM to 11:00 PM. We prepare fresh batches throughout the day. Please check our Google Maps listing or call us before visiting on festival days.',
  },
  {
    question: 'What is a bowl cake?',
    answer: 'A bowl cake is a layered dessert of soft cake, cream, and toppings served in a generous 500 ml bowl and eaten with a spoon. At Happy Beginning, bowl cakes come in 11 popular flavours including Belgium, Trippy Triple Chocolate, KitKat Burst, Nutella, and our Signature Bowl Cake.',
  },
  {
    question: 'What are the most popular desserts at Happy Beginning?',
    answer: 'Our top customer favourites are the Trippy Triple Chocolate Bowl Cake, Belgium Bowl Cake, Signature Bowl Cake, Triple Choco Delight Truffle Cup, Triple Addiction Laban, and the Pista Nutella Dream Laban (marked Must Try on our menu). The Belgium Chocolate Waffle is also a perennial bestseller.',
  },
  {
    question: 'What is Choco Laban?',
    answer: 'Choco Laban is our creamy signature dessert bowl that layers soft cake, rich cream, chocolate ganache, and crisp buttered kunafa together. We serve five varieties: Snow Bliss (white chocolate), Belgian Bliss, Triple Addiction, Kinder Cloud, and Pista Nutella Dream.',
  },
  {
    question: 'What waffles does Happy Beginning serve?',
    answer: 'Happy Beginning serves 14 fresh waffle flavours including Dark Chocolate, Belgium Chocolate, White Chocolate, Naked Nutella, Lotus Biscoff, Rich Pistachio, and Kinder Surprise. Waffles range from ₹89 to ₹169. We also serve stick waffles from ₹49 and mini pancakes from ₹99.',
  },
  {
    question: 'Can I order Happy Beginning desserts online?',
    answer: 'Yes! You can order our desserts directly online via Zomato and District for delivery, or message us on WhatsApp. You are also warmly welcome to visit our Mogappair East shop for takeaway.',
  },
  {
    question: 'Does Happy Beginning take party or bulk orders?',
    answer: 'Yes! For celebrations, birthdays, office events, or bulk party orders, message us on WhatsApp at +91 90804 88727 with your date, guest count, and preferred flavours. We will guide you through custom boxes and preparation notice.',
  },
  {
    question: 'Are Happy Beginning desserts vegetarian?',
    answer: 'Most of our desserts are 100% vegetarian. Veg or egg status is indicated for our items. If you follow a strict vegetarian diet or have specific preferences, please ask our friendly team before ordering.',
  },
  {
    question: 'Do your desserts contain nuts or other allergens?',
    answer: 'Our desserts may contain wheat or gluten, milk, soy, and nuts (including pistachio and hazelnut). Because all items are freshly prepared in our artisan kitchen, please inform our team of any severe allergies prior to placing your order.',
  },
  {
    question: 'What is the price range at Happy Beginning?',
    answer: 'At our Mogappair East shop, stick waffles start at ₹49, waffles from ₹89, bowl cakes from ₹120, Truffle Delight brownie cups from ₹159, and Choco Laban bowls from ₹199. Mini pancakes start at ₹99 for 8 pieces, and ice cream is available as a ₹49 add-on.',
  },
  {
    question: 'Who founded Happy Beginning?',
    answer: 'Happy Beginning was founded in Chennai by Ambika and Hari Haran with a vision to make premium-quality artisan desserts genuinely affordable for everyone, from children and students to families, with zero compromise on quality and hygiene.',
  },
  {
    question: 'Does Happy Beginning have seating and payment options?',
    answer: 'We provide takeaway service and welcoming dessert counter experience. We accept all major digital payments including UPI (Google Pay, PhonePe, Paytm), credit/debit cards, and cash.',
  },
  {
    question: 'What makes Happy Beginning different?',
    answer: 'Happy Beginning is known for innovative dessert formats: generous 500 ml layered bowl cakes, crunchy chocolate-loaded waffles, viral kunafa Choco Laban, and decadent brownie cups. We pair playful flavour combinations with attractive presentation at student- and family-friendly prices.',
  },
  {
    question: 'What are stick waffles and mini pancakes?',
    answer: 'Stick waffles are individual crisp waffles served on a wooden skewer for effortless on-the-go snacking (from ₹49). Mini pancakes are fluffy bite-sized pancakes served in boxes of 8 or 12 with chocolate drizzles (from ₹99). Both come in Classics, Premium, and Signature HB flavours.',
  },
  {
    question: 'Which Happy Beginning desserts are best for takeaway?',
    answer: 'All our bowl cakes, Truffle Delight cups, and Choco Laban bowls come securely packaged in sturdy sealed containers ideal for travel. For waffles and pancakes, ask for our Parcel-Safe Chocolate option for the best taste on the go.',
  },
  {
    question: 'Is parking available at Happy Beginning Mogappair East?',
    answer: 'Yes! Convenient and hassle-free parking spaces are readily available directly in front of and alongside our shop on Pari Salai, Mogappair East.',
  },
  {
    question: 'Is free Wi-Fi available at the dessert shop?',
    answer: 'Yes! We provide complimentary high-speed customer Wi-Fi so you can relax, stream, work, or share your delicious dessert moments while your orders are handcrafted fresh.',
  },
  {
    question: 'Does Happy Beginning have eggless and egg-based dessert options?',
    answer: 'Yes, we cater to all preferences! We offer a wide variety of vegetarian / eggless bowl cakes, waffles, and brownie cups, prepared with strict ingredient separation. We also serve select traditional egg-based cake recipes. Every menu item clearly indicates its preparation, and our staff is always happy to guide you.',
  },
]
