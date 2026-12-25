export interface CampaignCard {
  id: string
  badge: string
  title: string
  description: string
  image: string
  imageAlt: string
  ctaLabel: string
  ctaTo: string
  external?: boolean
  sourceUrl: string
  publishedDate: string
}

/**
 * Level 2: "What's Happening at Beano's"
 * Real campaigns captured directly from @beanoscafe on Instagram.
 */
export const WHATS_HAPPENING: CampaignCard[] = [
  {
    id: 'new-cairo-drivethru',
    badge: 'New Opening · Dec 21',
    title: 'New Cairo Drive-Thru Window',
    description: "Pull up for your morning coffee, afternoon matcha, or a quick bite at Mobil Station, South 90th Street (opposite EDNC Mall).",
    image: '/images/campaigns/current/new-cairo-drivethru.jpg',
    imageAlt: "Beano's New Cairo Drive-Thru pickup window",
    ctaLabel: 'Find New Cairo Branch',
    ctaTo: '/locations',
    sourceUrl: 'https://www.instagram.com/beanoscafe/reel/DhNS7HARzYZ/',
    publishedDate: 'Dec 21, 2026',
  },
  {
    id: 'beanos-essentials',
    badge: 'Just Posted · Dec 24',
    title: "Beano's Essentials to Go",
    description: "A little Beano's to take with you wherever you go — thermal flasks, travel mugs, Turkish coffee packs, and 100% Arabica beans.",
    image: '/images/campaigns/current/beanos-essentials.jpg',
    imageAlt: "Beano's Essentials shelf with flasks, travel mugs, and Turkish coffee",
    ctaLabel: 'Shop Coffee Packs',
    ctaTo: '/menu?cat=coffee-packs',
    sourceUrl: 'https://www.instagram.com/beanoscafe/reel/DhVUFx_jXyK/',
    publishedDate: 'Dec 24, 2026',
  },
  {
    id: 'iflag-run-club',
    badge: 'Community Run · Dec 25',
    title: 'iFLAG Run Club x Beano’s Maadi',
    description: 'Friday, Dec 25 at 9:00 AM in Maadi (2.5 km / 5 km). Sponsored by Beano’s — first 100 registered runners receive an exclusive windbreaker.',
    image: '/images/campaigns/current/iflag-run-club-maadi.jpg',
    imageAlt: 'iFLAG Run Club Maadi sponsored by Beano’s',
    ctaLabel: 'View Post on Instagram',
    ctaTo: 'https://www.instagram.com/iflagbars/p/DhP0XU3Nm6v/',
    external: true,
    sourceUrl: 'https://www.instagram.com/iflagbars/p/DhP0XU3Nm6v/',
    publishedDate: 'Dec 22, 2026',
  },
]

/**
 * Level 3: Temporary Christmas & Winter Seasonal Edit
 * Uses the real @beanoscafe Christmas Hot Chocolate campaign (Dec 19, 2026).
 * Set `enabled: false` after the season to remove cleanly.
 */
export const SEASONAL_CAMPAIGN = {
  enabled: true,
  seasonId: 'christmas-winter-2026',
  badge: 'Christmas Campaign · @beanoscafe',
  title: 'Christmas calls for a little extra chocolate.',
  subtitle: 'Make room for your favourite Hot Chocolate at Beano’s — served in our festive burgundy & gold holiday cups.',
  heroImage: '/images/campaigns/christmas/christmas-hot-chocolate.jpg',
  heroImageAlt: "Beano's festive burgundy and gold Christmas cups filled with hot chocolate and marshmallows",
  secondaryImage: '/images/campaigns/christmas/hot-chocolate-season.jpg',
  secondaryImageAlt: "Beano's Hot Chocolate Season festive gold and burgundy holiday cups",
  bgImage: '/images/campaigns/christmas/christmas-pines-bg.jpg',
  bgImageMobile: '/images/campaigns/christmas/christmas-pines-bg-mobile.jpg',
  sourceUrl: 'https://www.instagram.com/beanoscafe/p/DhIHk5azJjW/',
  bullets: [
    'French Hot Chocolate & Salted Vanilla Hot Chocolate',
    'Pistachio Latte & Iced Pistachio Latte',
    'Salted Caramel Frappe with honeycomb pieces',
  ],
  productSlugs: ['french-hot-chocolate', 'salted-vanilla-hot-chocolate', 'pistachio-latte', 'salted-caramel-frappe'],
  ctaLabel: 'Browse the full menu',
  ctaTo: '/menu',
}
