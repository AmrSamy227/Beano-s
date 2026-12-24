import { placePhoto, productPhoto } from './data'

export interface CampaignCard {
  id: string
  badge: string
  title: string
  description: string
  image: string
  imageAlt: string
  ctaLabel: string
  ctaTo: string
  sourceNote: string
}

/**
 * Level 2: "What's Happening at Beano's"
 * Verified campaigns & menu highlights from Beano's official Winter menu & branches.
 * Swap or reorder entries here without modifying homepage layout components.
 */
export const WHATS_HAPPENING: CampaignCard[] = [
  {
    id: 'winter-spiced-lattes',
    badge: 'New on Menu',
    title: "S'mores & Cinnamon Spanish Lattes",
    description: "Toasted S'mores Latte (235 EGP), Cinnamon Spanish Latte (215 EGP), and Pumpkin Spice Latte (230 EGP) — poured hot across all branches.",
    image: productPhoto('cafe-mocha'),
    imageAlt: "Beano's S'mores Latte and seasonal hot coffee",
    ctaLabel: 'Explore Hot Coffee',
    ctaTo: '/menu?cat=hot-coffee',
    sourceNote: "Verified from Beano's Official Winter Menu",
  },
  {
    id: 'matcha-cold-foam',
    badge: 'Matcha Bar',
    title: 'White Chocolate & Strawberry Matcha',
    description: 'Whisked to order hot, iced, or topped with cold foam — featuring Hot White Chocolate Matcha and Iced Strawberry Matcha.',
    image: '/images/menu-collages/matcha.png',
    imageAlt: "Beano's Iced Strawberry Matcha and Cold Foam Matcha",
    ctaLabel: 'Browse Matcha',
    ctaTo: '/menu?cat=matcha',
    sourceNote: "Verified from Beano's Official Winter Menu",
  },
  {
    id: 'gem-landmark',
    badge: 'Landmark Café',
    title: "Beano's at the Grand Egyptian Museum",
    description: 'Visit our Atrium Court café featuring the sculpted brass banyan tree, Egyptian alabaster lights, and Aswan granite bar.',
    image: placePhoto('gem-interior'),
    imageAlt: "Inside Beano's at the Grand Egyptian Museum",
    ctaLabel: 'View GEM Branch',
    ctaTo: '/locations',
    sourceNote: 'Official Branch Directory',
  },
]

/**
 * Level 3: Temporary Seasonal Edit (Christmas / Winter)
 * Set `enabled: false` after the season to hide the festive wrapper cleanly,
 * or replace `id` / `items` for the next seasonal campaign.
 */
export const SEASONAL_CAMPAIGN = {
  enabled: true,
  seasonId: 'christmas-winter-2026',
  badge: 'Christmas & Winter Edit',
  title: 'Warm cups for festive evenings.',
  subtitle: 'Seasonal pistachio, salted caramel, and toasted spice pours from our Winter Menu — crafted to share around the table.',
  bullets: [
    "New S'mores Latte & Salted Vanilla Hot Chocolate",
    'Pistachio Latte & Iced Pistachio Latte',
    'Salted Caramel Frappe with honeycomb pieces',
  ],
  productSlugs: ['pistachio-latte', 'salted-caramel-hot-chocolate', 'iced-pistachio-latte', 'salted-caramel-frappe'],
  ctaLabel: 'Browse the full menu',
  ctaTo: '/menu',
}
