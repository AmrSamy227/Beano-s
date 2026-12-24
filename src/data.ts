// Every string, price, branch, and photo on the Beano's site lives here.
// The Worker imports the menu and contact topics from this file too.

export const productPhoto = (name: string) => `/images/products/${name}.webp`
export const placePhoto = (name: string) => `/images/places/${name}.webp`

export const SITE = {
  name: "Beano's",
  tagline: 'The place that grows with you.',
  description: 'Coffee, food and good company. Your everyday zone.',
  instagram: 'https://www.instagram.com/beanoscafe/',
  instagramHandle: '@beanoscafe',
  facebook: 'https://www.facebook.com/beanoscafe/',
  tiktokHandle: '@beanos.cafe',
  talabat: 'https://www.talabat.com/egypt/restaurant/516601/beanos-cafe',
  elmenus: 'https://www.elmenus.com/cairo/beanos-cafe-957l',
  menuNote: '*All prices include VAT and exclude 12% service charge. Prices in EGP.',
  hoursNote: 'Opening hours vary by branch. Check the branch page on Google Maps before you visit.',
}

export const NAV = [
  { to: '/menu', label: 'Menu' },
  { to: '/story', label: 'Our Story' },
  { to: '/locations', label: 'Locations' },
  { to: '/contact', label: 'Contact' },
]

export const MARQUEE = ['specialty coffee', 'matcha', 'in-house bakery', 'all-day breakfast', 'sandwiches & wraps', 'salads & bowls', 'smoothies', 'desserts']

// ---------------------------------------------------------------------------
// Menu Categories (organized to match the Beano's brand tabs)

export type CategoryId =
  | 'picks'
  | 'pro-offers'
  | 'exclusive-combos'
  | 'iced-coffee'
  | 'mojitos'
  | 'hot-coffee'
  | 'iced-beverages'
  | 'matcha'
  | 'all-day-breakfast'
  | 'sandwiches'
  | 'salads-bowls'
  | 'desserts'
  | 'bakes-cakes'
  | 'bars'
  | 'chocolate-bars'
  | 'chips-nuts'
  | 'hot-beverages'
  | 'merchandise'
  | 'protein-shakes'
  | 'cookies'
  | 'coffee-packs'
  | 'soft-drinks'

export interface Category {
  id: CategoryId
  name: string
  short: string
  blurb: string
  photo: string
  pdfSection?: string
  pdfNote?: string
}

export const CATEGORIES: Category[] = [
  { id: 'picks', name: 'Picks for you 🔥', short: 'Picks for you 🔥', blurb: 'Most-loved Beano’s signatures and Winter Edit favourites.', photo: 'pistachio-latte', pdfSection: 'PICKS FOR YOU' },
  { id: 'pro-offers', name: 'Pro Offers', short: 'Pro Offers', blurb: 'High-protein blends, functional boosters and seasonal specials.', photo: 'power-punch', pdfSection: 'PRO OFFERS' },
  { id: 'exclusive-combos', name: 'Exclusive Combos', short: 'Exclusive Combos', blurb: 'Curated morning & afternoon pairings made for your table.', photo: 'mexican-taquitos', pdfSection: 'EXCLUSIVE COMBOS' },
  { id: 'iced-coffee', name: 'Iced Coffee', short: 'Iced Coffee', blurb: 'Slow sips for warm days — iced lattes, cold foam & blended frappes.', photo: 'iced-spanish-latte', pdfSection: 'ICED COFFEE' },
  { id: 'mojitos', name: 'Mojitos', short: 'Mojitos', blurb: 'Sparkling fruit mojitos with fresh mint and lime.', photo: 'passion-mojito', pdfSection: 'MOJITOS' },
  { id: 'hot-coffee', name: 'Hot Coffee', short: 'Hot Coffee', blurb: 'Signature 100% Arabica, pulled hot and poured with care.', photo: 'cappuccino', pdfSection: 'HOT COFFEE' },
  { id: 'iced-beverages', name: 'Iced Beverages', short: 'Iced Beverages', blurb: 'Fresh juices, smoothies, iced chocolate and milkshakes.', photo: 'blue-spirulina-smoothie', pdfSection: 'JUICES & SMOOTHIES' },
  { id: 'matcha', name: 'Matcha', short: 'Matcha', blurb: 'Hot, iced, blended and cold foam matcha, whisked to order.', photo: 'iced-matcha-latte', pdfSection: 'MATCHA!' },
  { id: 'all-day-breakfast', name: 'All Day Breakfast', short: 'All Day Breakfast', blurb: 'Served all day — poached eggs, breakfast bowls, crepes & pancakes.', photo: 'poached-eggs-salmon', pdfSection: 'ALL-DAY BREAKFAST' },
  { id: 'sandwiches', name: 'Sandwiches', short: 'Sandwiches', blurb: 'Sourdough, focaccia, simit and baguette — stacked to order.', photo: 'smoked-salmon-sandwich', pdfSection: 'THE SANDWICHES', pdfNote: 'Make it Whole Grain Bread — available upon request!' },
  { id: 'salads-bowls', name: 'Salads & Bowls', short: 'Salads & Bowls', blurb: 'Freshest bowls and crisp salads, built for a proper lunch.', photo: 'satay-bowl', pdfSection: 'SALADS & BOWLS' },
  { id: 'desserts', name: 'Desserts', short: 'Desserts', blurb: 'Cheesecakes, fondants, brownies and mini tarts.', photo: 'upside-cheesecake', pdfSection: 'DESSERTS' },
  { id: 'bakes-cakes', name: 'Bakes & Cakes', short: 'Bakes & Cakes', blurb: 'Croissants, savoury pockets, honey cake and loaves baked fresh in house.', photo: 'honey-cake', pdfSection: 'BAKES & CAKES' },
  { id: 'bars', name: 'Bars', short: 'Bars', blurb: 'Granola bars, keto & vegan protein bars for on-the-go fuel.', photo: 'chocolate-cashew-granola-bar', pdfSection: 'AMAZINGLY FLAVORFUL' },
  { id: 'chocolate-bars', name: 'Chocolate Bars', short: 'Chocolate Bars', blurb: 'Milk, dark and sugar-free chocolate bars.', photo: 'dark-chocolate', pdfSection: 'CHOCOLATE BARS' },
  { id: 'chips-nuts', name: 'Chips & Nuts', short: 'Chips & Nuts', blurb: 'Crisps, roasted nuts and brownie brittle.', photo: 'crisps', pdfSection: 'CHIPS & NUTS' },
  { id: 'hot-beverages', name: 'Hot Beverages', short: 'Hot Beverages', blurb: 'Warm sips — French hot chocolate, golden healer, cider & tea.', photo: 'french-hot-chocolate', pdfSection: 'WARM SIPS' },
  { id: 'merchandise', name: 'Merchandise', short: 'Merchandise', blurb: 'Thermal travel mugs and stainless steel flasks for your ritual.', photo: 'travel-mug', pdfSection: 'MERCHANDISE' },
  { id: 'protein-shakes', name: 'Protein Shakes', short: 'Protein Shakes', blurb: 'High-protein Limitless Alpha whey shakes blended fresh.', photo: 'ripped-berry', pdfSection: 'PROTEIN SHAKES' },
  { id: 'cookies', name: 'Cookies', short: 'Cookies', blurb: 'In-house baked cookies, including gluten-free and vegan.', photo: 'cookies', pdfSection: 'COOKIES' },
  { id: 'coffee-packs', name: "Beano's Coffee Packs", short: "Beano's Coffee Packs", blurb: 'Take Beano’s 100% Arabica, Turkish blends and capsules home.', photo: 'beanos-coffee-200', pdfSection: 'ON THE GO ESSENTIALS' },
  { id: 'soft-drinks', name: 'Soft Drinks', short: 'Soft Drinks', blurb: 'Chilled soft drinks, Red Bull and mineral/sparkling water.', photo: 'soft-drinks', pdfSection: 'SOFTS' },
]

export type Tag = 'popular' | 'new' | 'spicy' | 'veg' | 'vegan' | 'protein'

export const TAG_LABEL: Record<Tag, string> = {
  popular: 'Best Seller',
  new: 'New',
  spicy: 'Spicy',
  veg: 'Veg',
  vegan: 'Vegan',
  protein: 'High Protein',
}

export interface Product {
  slug: string
  name: string
  category: CategoryId
  alsoIn?: CategoryId[]
  photo: string
  price: string
  description: string
  tags?: Tag[]
  note?: string
}

export const MENU: Product[] = [
  { slug: 'pistachio-latte', name: 'Pistachio Latte', category: 'hot-coffee', alsoIn: ['picks', 'pro-offers'], photo: 'pistachio-latte', price: '190 / 220', description: 'Sweet pistachio sauce paired with espresso and steamed milk, topped with pistachio crumbs.', tags: ['new', 'popular'] },
  { slug: 'spanish-latte', name: 'Spanish Latte', category: 'hot-coffee', photo: 'caramel-spanish-latte', price: '165 / 180', description: 'Espresso with sweet condensed milk.' },
  { slug: 'smores-latte', name: "S'mores Latte", category: 'hot-coffee', photo: 'cafe-mocha', price: '235', description: 'Espresso, milk and chocolate with a toasted finish.', tags: ['new'] },
  { slug: 'hot-white-chocolate-matcha', name: 'Hot White Chocolate Matcha', category: 'matcha', photo: 'hot-matcha-latte', price: '280', description: 'Hot matcha with white chocolate.', tags: ['new'] },
  { slug: 'iced-latte', name: 'Iced Latte', category: 'iced-coffee', alsoIn: ['picks'], photo: 'iced-latte', price: '130 / 140 / 160', description: 'Espresso, foamed milk and ice cubes.', tags: ['popular'] },
  { slug: 'cappuccino', name: 'Cappuccino', category: 'hot-coffee', alsoIn: ['picks'], photo: 'cappuccino', price: '120 / 125 / 135', description: 'Espresso with steamed milk and a velvet foam cap.', tags: ['popular'] },
  { slug: 'iced-spanish-latte', name: 'Iced Spanish Latte', category: 'iced-coffee', alsoIn: ['picks'], photo: 'iced-spanish-latte', price: '180', description: 'Espresso, condensed milk and ice.' },
  { slug: 'iced-matcha-latte', name: 'Iced Matcha', category: 'matcha', alsoIn: ['picks'], photo: 'iced-matcha-latte', price: '190 / 230', description: 'Matcha, milk and honey with ice.' },
]

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)
export const bySlug = (slug: string) => MENU.find((d) => d.slug === slug)
export const itemsInCategory = (id: CategoryId) => MENU.filter((d) => d.category === id || d.alsoIn?.includes(id))
export const countByCategory = (id: CategoryId) => itemsInCategory(id).length

export const SIGNATURES = ['cappuccino', 'pistachio-latte', 'iced-spanish-latte', 'iced-matcha-latte']

export const WINTER_EDIT = ['pistachio-latte', 'iced-pistachio-latte', 'salted-caramel-frappe']

export const WINTER_STORY = {
  eyebrow: "What's new",
  title: 'The Winter Edit is here.',
  body: 'Pistachio, salted caramel and honey spice are back for the season.',
  bullets: ['New Pistachio Latte and Iced Pistachio Latte'],
  cta: 'Browse the full menu',
}

export const INTRO = {
  eyebrow: "We are Beano’s",
  title: 'Built around our love for coffee, food',
  titleAccent: '& feeling good.',
  body: ["Beano's is an energetic hub of flavour, fun and meaningful connections."],
  cta: 'Read our story',
}

export const WAY = {
  items: [
    { title: '100% Arabica', body: 'Our signature blend, brewed smooth and full-bodied.' },
    { title: 'Baked in house', body: 'Croissants, cakes and cookies, fresh through the day.' },
  ],
}

export const SIGNATURES_COPY = {
  eyebrow: 'Signatures',
  title: 'The usuals.',
  body: 'Everyday favourites from the winter menu.',
}

export const CATEGORIES_COPY = {
  eyebrow: 'The menu',
  title: 'Pick a craving.',
  body: 'All your Beano’s favourites, organized by mood and craving.',
}

export const ZONE_COPY = {
  eyebrow: 'Locations',
  title: 'Find your zone.',
  body: "From Maadi to Alexandria, there is a Beano's near the people you love.",
}

export const EXPERIENCE = {
  eyebrow: 'The Beano’s experience',
  title: 'Made for coffee.',
  titleAccent: 'Built for company.',
  body: "Beano's is more than a coffee stop.",
  moments: [
    { n: '01', title: 'Catch up', body: 'Big tables, good coffee and room for the whole group.' },
  ],
}

export const STORY = {
  eyebrow: 'Our story',
  title: 'The place that grows',
  titleAccent: 'with you.',
  lead: "We are Beano's — built around our love for coffee, food & feeling good.",
  body: ['Energetic connections are at the heart of everything we do.'],
  values: [
    { n: '01', title: 'Coffee', body: 'Signature 100% Arabica.' },
  ],
}

export const GEM = {
  eyebrow: 'GEM',
  photos: ['gem-tree', 'gem-interior', 'zamalek-interior'],
  body: 'A brass banyan tree folded from pierced sheets.',
  bullets: [
    { title: 'Brass banyan tree', body: 'A sculpted brass tree folded from pierced sheets.' },
    { title: 'Egyptian alabaster lights', body: 'Warm alabaster lighting throughout the space.' },
  ],
  note: 'Open daily',
}

export const CONTACT = {
  topics: ['General', 'Feedback', 'Careers'],
  body: 'Get in touch with Beano’s.',
  note: 'We reply within 48 hours.',
}

export const FOOTER = {
  blurb: 'Good coffee. Good food. Good people.',
  orderLinks: [{ label: 'Talabat', href: 'https://www.talabat.com/egypt/restaurant/516601/beanos-cafe' }],
  socialLinks: [{ label: 'Instagram', href: 'https://www.instagram.com/beanoscafe/' }],
  newsletter: { title: 'Newsletter', body: 'Stay in the loop.' },
}

export const AREAS = ['Maadi', 'Zamalek', 'New Cairo', 'GEM', 'Alexandria']


export const HERO = {
  eyebrow: 'Your everyday zone',
  line1: 'Good coffee.',
  line2: 'Good food.',
  line3: 'Good people.',
  body: "Beano's is the place that grows with you. Good coffee, good food and the people who make the day better.",
  primary: 'See the menu',
  secondary: 'Find a café',
  meta: ['22 cafés across Egypt', 'Dine in, takeaway, delivery'],
}

export type LocationFeature = 'Outdoor Seating' | 'Work Friendly' | 'Drive-Thru' | 'All-Day Breakfast' | 'Open Now'

export interface BranchCard {
  id: string
  name: string
  city: 'Cairo' | 'Giza' | 'Alexandria'
  area: string
  blurb: string
  address: string
  hours: string
  phone: string
  photo: string
  tags: LocationFeature[]
  featured: boolean
  features: string[]
  maps: string
}

export const BRANCH_CARDS: BranchCard[] = [
  {
    id: 'gem',
    name: "Beano's GEM",
    city: 'Cairo',
    area: 'Grand Egyptian Museum',
    blurb: 'Our landmark café at the Grand Egyptian Museum.',
    address: 'Grand Egyptian Museum, Giza',
    hours: '9:00 AM – 10:00 PM',
    phone: '+20 100 000 0000',
    photo: 'gem-interior',
    tags: ['Outdoor Seating', 'Work Friendly', 'All-Day Breakfast', 'Open Now'],
    featured: true,
    features: ['Brass banyan tree', 'Alabaster lights', 'Dine in'],
    maps: 'https://maps.google.com/?q=Grand+Egyptian+Museum+Beano%27s',
  },
  {
    id: 'zamalek',
    name: "Beano's Zamalek",
    city: 'Cairo',
    area: 'Zamalek',
    blurb: 'Warm wood, terrazzo and the neon glow.',
    address: 'Mohamed Mahmoud St., Cairo',
    hours: '8:00 AM – 11:00 PM',
    phone: '+20 100 000 0001',
    photo: 'zamalek-interior',
    tags: ['Outdoor Seating', 'Work Friendly', 'Open Now'],
    featured: false,
    features: ['Terrazzo counter', 'Big tables'],
    maps: 'https://maps.google.com/?q=Beano%27s+Zamalek',
  },
  {
    id: 'maadi',
    name: "Beano's Maadi",
    city: 'Cairo',
    area: 'Maadi',
    blurb: 'Garden seating in the shade of the palms.',
    address: 'Degla 210 St., Cairo',
    hours: '8:00 AM – 11:00 PM',
    phone: '+20 100 000 0002',
    photo: 'maadi-garden',
    tags: ['Outdoor Seating', 'All-Day Breakfast', 'Open Now'],
    featured: false,
    features: ['Garden terrace'],
    maps: 'https://maps.google.com/?q=Beano%27s+Maadi',
  },
]

export const MORE_LOCATIONS_LIST = ['New Cairo', 'Sheikh Zayed', 'Alexandria', 'Heliopolis', 'Nasr City']
