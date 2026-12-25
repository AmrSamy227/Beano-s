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
// Menu Categories (22 tabs matching Beano's menu structure)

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
  { id: 'picks', name: 'Picks for you 🔥', short: 'Picks for you 🔥', blurb: 'Most-loved Beano’s signatures and customer favourites.', photo: 'cappuccino', pdfSection: 'PICKS FOR YOU' },
  { id: 'pro-offers', name: 'Pro Offers', short: 'Pro Offers', blurb: 'Curated bundles, protein blends, and seasonal specials.', photo: 'mexican-taquitos', pdfSection: 'PRO OFFERS' },
  { id: 'exclusive-combos', name: 'Exclusive Combos', short: 'Exclusive Combos', blurb: 'Curated morning & afternoon pairings made for your table.', photo: 'plain-croissant', pdfSection: 'EXCLUSIVE COMBOS' },
  { id: 'iced-coffee', name: 'Iced Coffee', short: 'Iced Coffee', blurb: 'Slow sips for warm days — iced lattes, cold foam & blended frappes.', photo: 'iced-spanish-latte', pdfSection: 'ICED COFFEE' },
  { id: 'mojitos', name: 'Mojitos', short: 'Mojitos', blurb: 'Sparkling fruit mojitos with fresh mint and lime.', photo: 'passion-mojito', pdfSection: 'MOJITOS' },
  { id: 'hot-coffee', name: 'Hot Coffee', short: 'Hot Coffee', blurb: 'Signature 100% Arabica, pulled hot and poured with care.', photo: 'cappuccino', pdfSection: 'HOT COFFEE' },
  { id: 'iced-beverages', name: 'Iced Beverages', short: 'Iced Beverages', blurb: 'Fresh juices, smoothies, iced chocolate and milkshakes.', photo: 'blue-spirulina-smoothie', pdfSection: 'JUICES & SMOOTHIES' },
  { id: 'matcha', name: 'Matcha', short: 'Matcha', blurb: 'Hot, iced, blended and cold foam matcha, whisked to order.', photo: 'iced-matcha-latte', pdfSection: 'MATCHA!' },
  { id: 'all-day-breakfast', name: 'All Day Breakfast', short: 'All Day Breakfast', blurb: 'Served all day — poached eggs, breakfast bowls, crepes & pancakes.', photo: 'poached-eggs-salmon', pdfSection: 'ALL-DAY BREAKFAST' },
  { id: 'sandwiches', name: 'Sandwiches', short: 'Sandwiches', blurb: 'Sourdough, focaccia, simit and baguette — stacked to order.', photo: 'smoked-salmon-sandwich', pdfSection: 'THE SANDWICHES', pdfNote: 'Make it Whole Grain Bread — available upon request!' },
  { id: 'salads-bowls', name: 'Salads & Bowls', short: 'Salads & Bowls', blurb: 'Freshest bowls and crisp salads, built for a proper lunch.', photo: 'satay-bowl', pdfSection: 'SALADS & BOWLS' },
  { id: 'desserts', name: 'Desserts', short: 'Desserts', blurb: 'Cheesecakes, fondants, brownies and mini tarts.', photo: 'upside-cheesecake', pdfSection: 'DESSERTS' },
  { id: 'bakes-cakes', name: 'Bakes & Cakes', short: 'Bakes & Cakes', blurb: 'Croissants, savoury pockets, brownies and cakes baked fresh in house.', photo: 'honey-cake', pdfSection: 'BAKES & CAKES' },
  { id: 'bars', name: 'Bars', short: 'Bars', blurb: 'Granola bars, keto & vegan protein bars for on-the-go fuel.', photo: 'chocolate-cashew-granola-bar', pdfSection: 'AMAZINGLY FLAVORFUL' },
  { id: 'chocolate-bars', name: 'Chocolate Bars', short: 'Chocolate Bars', blurb: 'Belgian dark, hazelnut, and salted caramel chocolate bars.', photo: 'dark-chocolate', pdfSection: 'CHOCOLATE BARS' },
  { id: 'chips-nuts', name: 'Chips & Nuts', short: 'Chips & Nuts', blurb: 'Crisps and roasted flavoured nuts.', photo: 'crisps', pdfSection: 'CHIPS & NUTS' },
  { id: 'hot-beverages', name: 'Hot Beverages', short: 'Hot Beverages', blurb: 'Warm sips — French hot chocolate, golden healer, sahlab, cider & tea.', photo: 'french-hot-chocolate', pdfSection: 'WARM SIPS' },
  { id: 'merchandise', name: 'Merchandise', short: 'Merchandise', blurb: 'Thermal travel mugs and stainless steel flasks for your ritual.', photo: 'travel-mug', pdfSection: 'MERCHANDISE' },
  { id: 'protein-shakes', name: 'Protein Shakes', short: 'Protein Shakes', blurb: 'High-protein Limitless Alpha whey shakes blended fresh.', photo: 'ripped-berry', pdfSection: 'PROTEIN SHAKES' },
  { id: 'cookies', name: 'Cookies', short: 'Cookies', blurb: 'In-house baked cookies, including gluten-free and vegan.', photo: 'cookies', pdfSection: 'COOKIES' },
  { id: 'coffee-packs', name: "Beano's Coffee Packs", short: "Beano's Coffee Packs", blurb: 'Take Beano’s 100% Arabica, Turkish blends and capsules home.', photo: 'beanos-coffee-200', pdfSection: 'ON THE GO ESSENTIALS' },
  { id: 'soft-drinks', name: 'Soft Drinks', short: 'Soft Drinks', blurb: 'Chilled soft drinks, Red Bull and mineral/sparkling water.', photo: 'soft-drinks', pdfSection: 'SOFTS' },
]

export type Tag = 'popular' | 'new' | 'spicy' | 'veg' | 'vegan' | 'protein'

export const TAG_LABEL: Record<Tag, string> = {
  popular: 'Popular',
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
  // Pro Offers & Exclusive Combos
  { slug: 'morning-bundle', name: 'Morning Bundle', category: 'pro-offers', alsoIn: ['picks', 'all-day-breakfast'], photo: 'mexican-taquitos', price: '421.43', description: '1 Breakfast Taquitos + 1 Iced Latte.', tags: ['popular'] },
  { slug: 'plain-croissant-iced-latte', name: 'Plain Croissant + Iced Latte', category: 'exclusive-combos', alsoIn: ['bakes-cakes'], photo: 'plain-croissant', price: '242.86', description: 'Buttery flaky plain croissant paired with a refreshing iced latte for the perfect morning or afternoon combination.' },
  { slug: 'thyme-croissants-flat-white', name: 'Thyme Croissants, Flat White', category: 'exclusive-combos', alsoIn: ['bakes-cakes'], photo: 'cheese-thyme-croissant', price: '235.71', description: 'Croissants with butter filled with delicious cheese and thyme + rich velvety Flat White.' },

  // Iced Coffee
  { slug: 'iced-spanish-latte', name: 'Iced Spanish Latte', category: 'iced-coffee', alsoIn: ['picks'], photo: 'iced-spanish-latte', price: '170', description: 'Made with milk, espresso, and condensed milk.', tags: ['popular'] },
  { slug: 'iced-salted-brownie-cold-foam', name: 'Iced Salted Brownie Latte Cold Foam', category: 'iced-coffee', photo: 'iced-salted-brownie-cold-foam', price: '195', description: 'Milk, espresso, salted brownie sauce & cold foam.' },
  { slug: 'iced-orange-velvet-cold-foam', name: 'Iced Orange Velvet Latte Cold Foam', category: 'iced-coffee', photo: 'iced-orange-velvet-cold-foam', price: '195', description: 'Milk, espresso, orange velvet sauce & cold foam.' },
  { slug: 'iced-americano', name: 'Iced Americano', category: 'iced-coffee', photo: 'iced-americano', price: '105', description: 'Double espresso shots poured over ice and topped with cold water for a refreshing and bold coffee experience.' },
  { slug: 'iced-latte', name: 'Iced Latte', category: 'iced-coffee', alsoIn: ['picks'], photo: 'iced-latte', price: '125', description: 'Espresso, foamed milk and ice cubes served without sugar.', tags: ['popular'] },
  { slug: 'iced-mocha', name: 'Iced Mocha', category: 'iced-coffee', photo: 'iced-mocha', price: '150', description: 'Espresso coffee & chocolate sauce blended with milk.' },
  { slug: 'iced-white-mocha', name: 'Iced White Mocha', category: 'iced-coffee', photo: 'iced-mocha', price: '150', description: 'Espresso, white chocolate, milk and whipped cream.' },
  { slug: 'vanilla-frappe', name: 'Vanilla Frappe', category: 'iced-coffee', photo: 'vanilla-frappe', price: '150', description: 'Frappe full cream milk & vanilla syrup.' },
  { slug: 'chocolate-frappe', name: 'Chocolate Frappe', category: 'iced-coffee', photo: 'chocolate-frappe', price: '150', description: 'Frappe full cream milk & chocolate sauce.' },
  { slug: 'caramel-frappe', name: 'Caramel Frappe', category: 'iced-coffee', photo: 'caramel-frappe', price: '150', description: 'Frappe full cream milk & caramel sauce.', tags: ['popular'] },
  { slug: 'salted-caramel-frappe', name: 'Salted Caramel Frappe', category: 'iced-coffee', alsoIn: ['pro-offers'], photo: 'salted-caramel-frappe', price: '205', description: 'Frappe with full cream milk, salted caramel flavor & honeycomb pieces.', tags: ['new'] },
  { slug: 'iced-brown-sugar-latte', name: 'Iced Brown Sugar Latte', category: 'iced-coffee', photo: 'iced-brown-sugar-latte', price: '150', description: 'Double shot espresso, whole milk and brown sugar.' },
  { slug: 'iced-salted-brownie-latte', name: 'Iced Salted Brownie Latte', category: 'iced-coffee', photo: 'iced-salted-brownie-cold-foam', price: '150', description: 'A luxurious blend of a double shot of espresso and full fat milk poured over ice with salted brownie syrup.' },
  { slug: 'iced-pistachio-latte', name: 'Iced Pistachio Latte', category: 'iced-coffee', alsoIn: ['pro-offers'], photo: 'iced-pistachio-latte', price: '205', description: 'Espresso flavored with creamy pistachio sauce & full fat milk.', tags: ['new'] },
  { slug: 'iced-salted-vanilla', name: 'Iced Salted Vanilla', category: 'iced-coffee', photo: 'iced-latte', price: '160', description: 'Double shot espresso, full cream milk & salted vanilla syrup.' },
  { slug: 'iced-honey-cinnamon-latte', name: 'Iced Honey Cinnamon Latte', category: 'iced-coffee', photo: 'iced-latte', price: '150', description: 'Iced espresso with steamed milk, honey and cinnamon.' },
  { slug: 'iced-smores-latte', name: "Iced S'mores Latte", category: 'iced-coffee', photo: 'iced-salted-brownie-cold-foam', price: '220', description: 'Iced latte with chocolate and a toasted finish.', tags: ['new'] },
  { slug: 'iced-cinnamon-spanish-latte', name: 'Iced Cinnamon Spanish Latte', category: 'iced-coffee', photo: 'iced-spanish-latte', price: '180', description: 'Iced Spanish latte with warm cinnamon.', tags: ['new'] },
  { slug: 'creamy-banana-latte', name: 'Creamy Banana Latte', category: 'iced-coffee', photo: 'iced-latte', price: '170', description: 'Iced latte blended with creamy banana.' },

  // Mojitos
  { slug: 'peach-mojito', name: 'Peach Mojito', category: 'mojitos', photo: 'passion-mojito', price: '155', description: 'A refreshing blend of juicy peach, fresh mint, zesty lime, and sparkling soda over ice.', tags: ['vegan'] },
  { slug: 'passion-fruit-mojito', name: 'Passion Fruit Mojito', category: 'mojitos', photo: 'passion-mojito', price: '155', description: 'A tropical mix of tangy passion fruit, fresh mint, lime, and sparkling soda.', tags: ['vegan'] },
  { slug: 'blueberry-mojito', name: 'Blueberry Mojito', category: 'mojitos', photo: 'blueberry-mojito', price: '155', description: 'A refreshing fusion of sweet blueberries, fresh mint, lime, and sparkling soda.', tags: ['vegan'] },

  // Hot Coffee
  { slug: 'espresso', name: 'Espresso', category: 'hot-coffee', photo: 'espresso', price: '80', description: 'Enjoy the strong and rich flavor of fresh espresso.' },
  { slug: 'espresso-macchiato', name: 'Espresso Macchiato', category: 'hot-coffee', photo: 'espresso-macchiato', price: '95', description: 'Espresso with a little foam.' },
  { slug: 'caramel-macchiato', name: 'Caramel Macchiato', category: 'hot-coffee', photo: 'caramel-macchiato', price: '135', description: 'A blend of espresso and steamed milk with a rich touch of caramel sauce.', tags: ['popular'] },
  { slug: 'spanish-latte', name: 'Spanish Latte', category: 'hot-coffee', photo: 'caramel-spanish-latte', price: '150', description: 'Espresso with condensed milk.' },
  { slug: 'caramel-spanish-latte', name: 'Caramel Spanish Latte', category: 'hot-coffee', photo: 'caramel-spanish-latte', price: '155', description: 'Espresso with condensed milk and caramel sauce.' },
  { slug: 'cafe-latte', name: 'Cafe Latte', category: 'hot-coffee', alsoIn: ['picks'], photo: 'cafe-latte', price: '110', description: 'Made with espresso and steamed milk, ideal to start your day or enjoy a special break.' },
  { slug: 'pistachio-latte', name: 'Pistachio Latte', category: 'hot-coffee', alsoIn: ['pro-offers'], photo: 'pistachio-latte', price: '185', description: 'Sweet pistachio sauce paired with espresso and steamed milk, topped with pistachio crumbs.', tags: ['new', 'popular'] },
  { slug: 'cappuccino', name: 'Cappuccino', category: 'hot-coffee', alsoIn: ['picks'], photo: 'cappuccino', price: '110', description: 'Espresso with steamed milk for a balanced flavor and a rich, smooth texture.', tags: ['popular'] },
  { slug: 'flat-white', name: 'Flat White', category: 'hot-coffee', alsoIn: ['picks'], photo: 'flat-white', price: '105', description: 'Rich velvety espresso coffee expertly blended with steamed silky milk.', tags: ['popular'] },
  { slug: 'deep-white', name: 'Deep White', category: 'hot-coffee', photo: 'deep-white', price: '105', description: 'Triple shot espresso & full cream milk.' },
  { slug: 'cafe-mocha', name: 'Cafe Mocha', category: 'hot-coffee', photo: 'cafe-mocha', price: '135', description: 'Espresso with steamed milk and chocolate sauce.' },
  { slug: 'white-mocha', name: 'White Mocha', category: 'hot-coffee', photo: 'cafe-mocha', price: '135', description: 'Espresso shots, steamed milk and velvety whipped cream.' },
  { slug: 'american-coffee', name: 'American Coffee', category: 'hot-coffee', photo: 'american-coffee', price: '105', description: 'American coffee with hot water.' },
  { slug: 'turkish-coffee', name: 'Turkish Coffee', category: 'hot-coffee', photo: 'turkish-coffee', price: '85', description: 'Authentic Turkish coffee made from our finest hand-picked Arabica coffee beans.' },
  { slug: 'honey-cinnamon-latte', name: 'Hot Honey Cinnamon Latte', category: 'hot-coffee', photo: 'honey-cinnamon-latte', price: '125', description: 'Steamed milk, espresso, cinnamon and honey.' },
  { slug: 'salted-caramel-latte', name: 'Hot Salted Caramel Latte', category: 'hot-coffee', photo: 'salted-caramel-latte', price: '170', description: 'Espresso and milk with salted caramel flavor and honeycomb pieces.' },
  { slug: 'power-couple-latte', name: 'Power Couple Latte', category: 'hot-coffee', photo: 'cafe-latte', price: '110', description: 'Espresso, nutmeg, cinnamon and milk.' },
  { slug: 'dirty-chai-latte', name: 'Dirty Chai Latte', category: 'hot-coffee', photo: 'cafe-latte', price: '160', description: 'Double shot espresso, whole milk and Chai latte drink.' },
  { slug: 'smores-latte', name: "S'mores Latte", category: 'hot-coffee', photo: 'cafe-mocha', price: '235', description: 'Espresso, milk and chocolate with a toasted marshmallow finish.', tags: ['new'] },
  { slug: 'cinnamon-spanish-latte', name: 'Cinnamon Spanish Latte', category: 'hot-coffee', photo: 'caramel-spanish-latte', price: '215', description: 'Spanish latte with a warm cinnamon finish.', tags: ['new'] },
  { slug: 'pumpkin-spice-latte', name: 'Pumpkin Spice Latte', category: 'hot-coffee', photo: 'cafe-latte', price: '230', description: 'Espresso, steamed milk and seasonal pumpkin spice.', tags: ['new'] },

  // Iced Beverages
  { slug: 'iced-chocolate', name: 'Ice Chocolate', category: 'iced-beverages', photo: 'iced-chocolate', price: '170', description: 'Rich premium cocoa powder and frothy full cream milk drizzled with chocolate sauce.' },
  { slug: 'energize-smoothie', name: 'Energize Smoothie', category: 'iced-beverages', photo: 'avocado-green-power-smoothie', price: '165', description: 'Banana, dates, full cream milk and cinnamon.' },
  { slug: 'pink-pitaya-smoothie', name: 'Pink Pitaya Smoothie', category: 'iced-beverages', alsoIn: ['pro-offers'], photo: 'pink-pitaya-smoothie', price: '220', description: 'Full cream milk, pink pitaya powder, pineapple & banana.', tags: ['veg'] },
  { slug: 'avocado-green-power-smoothie', name: 'Avocado Green Power Smoothie', category: 'iced-beverages', alsoIn: ['pro-offers'], photo: 'avocado-green-power-smoothie', price: '165', description: 'Dates, avocado, chia seeds & flaxseeds with full cream milk.', tags: ['veg'] },
  { slug: 'blue-spirulina-smoothie', name: 'Blue Spirulina Smoothie', category: 'iced-beverages', alsoIn: ['pro-offers'], photo: 'blue-spirulina-smoothie', price: '200', description: 'Full cream milk, blue spirulina powder, banana, dates & sugar free chocolate flakes.', tags: ['veg'] },
  { slug: 'blackberry-hibiscus-smoothie', name: 'Blackberry Hibiscus Smoothie', category: 'iced-beverages', photo: 'blackberry-hibiscus-smoothie', price: '175', description: 'Sweet hibiscus flowers and blackberry juice blended with ice.' },
  { slug: 'lemon-mint-smoothie', name: 'Lemon And Mint Smoothie', category: 'iced-beverages', photo: 'lemon-mint-smoothie', price: '145', description: 'Lemon with fresh mint blended with ice.', tags: ['vegan'] },
  { slug: 'banana-twist-smoothie', name: 'Banana Twist', category: 'iced-beverages', photo: 'banana-twist-smoothie', price: '200', description: 'Banana, mango, yogurt and pineapple.' },
  { slug: 'peach-apple-delight-smoothie', name: 'Peach Apple Delight', category: 'iced-beverages', photo: 'peach-apple-delight-smoothie', price: '175', description: 'A blend of apple, peach, mango and cranberry juice.' },
  { slug: 'strawberry-smoothie', name: 'Strawberry Smoothie', category: 'iced-beverages', photo: 'strawberry-smoothie', price: '175', description: 'Refreshing blended strawberry smoothie.', tags: ['vegan'] },
  { slug: 'passion-fruit-smoothie', name: 'Mango Passion Fruit Smoothie', category: 'iced-beverages', photo: 'passion-smoothie', price: '185', description: 'A blend of passion fruit and fresh mango juice.' },
  { slug: 'mango-smoothie', name: 'Mango Smoothie', category: 'iced-beverages', photo: 'mango-smoothie', price: '175', description: 'Fresh blended mango smoothie.', tags: ['vegan'] },
  { slug: 'mango-juice', name: 'Mango Juice', category: 'iced-beverages', photo: 'mango-juice', price: '120', description: 'Made from the freshest, ripest mangos.', tags: ['vegan'] },
  { slug: 'strawberry-juice', name: 'Strawberry Juice', category: 'iced-beverages', photo: 'strawberry-juice', price: '110', description: 'Refreshing and delicious fresh strawberry juice.', tags: ['vegan'] },
  { slug: 'guava-juice', name: 'Guava Juice', category: 'iced-beverages', photo: 'guava-juice', price: '110', description: 'Freshly squeezed guava packed with vitamin C.', tags: ['vegan'] },
  { slug: 'orange-juice', name: 'Orange Juice', category: 'iced-beverages', photo: 'orange-juice', price: '110', description: 'Freshly squeezed orange juice.', tags: ['vegan'] },
  { slug: 'immunity-booster', name: 'Immunity Booster (By Waterkind)', category: 'iced-beverages', alsoIn: ['pro-offers'], photo: 'orange-juice', price: '255', description: 'Waterkind electrolytes, ginger, honey, orange juice & lemon.', tags: ['new'] },
  { slug: 'pink-lemonade', name: 'Pink Lemonade (By Waterkind)', category: 'iced-beverages', alsoIn: ['pro-offers'], photo: 'strawberry-juice', price: '255', description: 'Waterkind strawberry lime sugar free, strawberry syrup & lemon.', tags: ['new'] },

  // Matcha
  { slug: 'classic-iced-matcha-cold-foam', name: 'Classic Iced Matcha Cold Foam', category: 'matcha', photo: 'iced-matcha-latte', price: '220', description: 'Milk, matcha powder, condensed milk & cold foam.' },
  { slug: 'strawberry-iced-matcha-cold-foam', name: 'Strawberry Iced Matcha Cold Foam', category: 'matcha', photo: 'iced-strawberry-matcha', price: '230', description: 'Milk, matcha powder, strawberry & cold foam.' },
  { slug: 'blueberry-iced-matcha-cold-foam', name: 'Blueberry Iced Matcha Cold Foam', category: 'matcha', photo: 'iced-strawberry-matcha', price: '230', description: 'Milk, matcha powder, blueberry & cold foam.' },
  { slug: 'blue-iced-matcha-cold-foam', name: 'Blue Iced Matcha Cold Foam', category: 'matcha', photo: 'iced-matcha-latte', price: '265', description: 'Milk, matcha powder, butterfly pea powder & cold foam.' },
  { slug: 'sea-salt-caramel-cold-foam-matcha', name: 'Sea Salted Caramel Iced Matcha Cold Foam', category: 'matcha', photo: 'sea-salt-caramel-cold-foam-matcha', price: '265', description: 'Milk, matcha powder, sea salt caramel, and cold foam.' },
  { slug: 'iced-matcha-latte', name: 'Iced Matcha', category: 'matcha', photo: 'iced-matcha-latte', price: '180', description: 'Matcha powder frappe, milk and honey with ice cubes.' },
  { slug: 'iced-strawberry-matcha', name: 'Iced Strawberry Matcha', category: 'matcha', photo: 'iced-strawberry-matcha', price: '190', description: 'Refreshing iced matcha blended with sweet strawberry syrup and creamy full milk.' },
  { slug: 'iced-blueberry-matcha', name: 'Iced Blueberry Matcha', category: 'matcha', photo: 'iced-strawberry-matcha', price: '190', description: 'Matcha powder, blueberry syrup and full cream milk.' },
  { slug: 'iced-blue-oat-matcha', name: 'Iced Blue Oat Matcha', category: 'matcha', photo: 'iced-matcha-latte', price: '225', description: 'Matcha powder, blue butterfly pea powder, and oat milk.' },
  { slug: 'blended-matcha', name: 'Blended Matcha', category: 'matcha', photo: 'blended-matcha', price: '180', description: 'Matcha powder mixed with whole milk, condensed milk, and honey.' },
  { slug: 'blended-vanilla-coconut-matcha', name: 'Blended Vanilla Coconut Milk Matcha', category: 'matcha', photo: 'blended-vanilla-coconut-matcha', price: '245', description: 'Matcha powder, coconut milk, sugar-free vanilla syrup & honey.' },
  { slug: 'hot-matcha-latte', name: 'Hot Matcha Latte', category: 'matcha', photo: 'hot-matcha-latte', price: '170', description: 'Matcha powder, full fat milk & honey.' },
  { slug: 'hot-strawberry-matcha', name: 'Hot Strawberry Matcha', category: 'matcha', photo: 'hot-strawberry-matcha', price: '205', description: 'Matcha powder, strawberry syrup & honey.' },
  { slug: 'hot-white-chocolate-matcha', name: 'Hot White Chocolate Matcha', category: 'matcha', photo: 'hot-matcha-latte', price: '280', description: 'Hot matcha whisked with creamy white chocolate.', tags: ['new'] },

  // All Day Breakfast
  { slug: 'smoked-salmon-egg-wrap', name: 'Smoked Salmon And Egg Wrap', category: 'all-day-breakfast', photo: 'scrambled-avocado', price: '425', description: 'Tortilla brown bread with eggs, dill, capers, avocado and salmon, served with creamy tartar sauce and grilled potatoes.' },
  { slug: 'white-egg-omelette', name: 'White Egg Omelette', category: 'all-day-breakfast', photo: 'veggie-omelette', price: '275', description: 'White omelet, served on brown bread with grilled potatoes.' },
  { slug: 'vegetable-omelette', name: 'Vegetable Omelette', category: 'all-day-breakfast', photo: 'veggie-omelette', price: '285', description: 'Omelet egg with bell peppers, tomatoes, olives and onions, served on brown bread with grilled potatoes.', tags: ['veg'] },
  { slug: 'mexican-breakfast-taquitos', name: 'Mexican Breakfast Taquitos', category: 'all-day-breakfast', photo: 'mexican-taquitos', price: '295', description: 'Scrambled eggs with cheddar cheese, smoked turkey, onions and peppers in Mexican wrap with seasoned potatoes.' },
  { slug: 'smoked-turkey-omelette', name: 'Smoked Turkey Omelette', category: 'all-day-breakfast', photo: 'smoked-turkey-omelette', price: '295', description: 'Seasoned omelet egg with smoked turkey, olives and green peppers served on brown bread with grilled potatoes.' },
  { slug: 'scrambled-salmon-avocado', name: 'Scrambled Egg With Avocado', category: 'all-day-breakfast', photo: 'scrambled-avocado', price: '425', description: 'Scrambled eggs, smoked salmon, avocado, and capers served on brown bread with grilled potatoes.' },
  { slug: 'poached-eggs-salmon', name: 'Poached Eggs With Smoked Salmon', category: 'all-day-breakfast', photo: 'poached-eggs-salmon', price: '425', description: 'Buttered brown toast, avocado, poached eggs, smoked salmon, side salad of pickled cucumbers and capers.', tags: ['popular'] },
  { slug: 'egg-avocado-brioche', name: 'Egg Avocado Brioche', category: 'all-day-breakfast', photo: 'egg-avocado-brioche', price: '280', description: 'Omelet, avocado, arugula, & melted mozzarella cheese.', tags: ['veg'] },
  { slug: 'oriental-breakfast', name: 'Oriental Breakfast', category: 'all-day-breakfast', photo: 'oriental-breakfast', price: '225', description: 'Beano’s foul with special oriental herbs khalta.', tags: ['veg'] },
  { slug: 'classic-pancakes', name: 'Classic Pancakes', category: 'all-day-breakfast', alsoIn: ['picks'], photo: 'pancakes', price: '235', description: 'Served with butter and honey.', tags: ['popular'] },
  { slug: 'chocolate-chip-pancakes', name: 'Chocolate Chip Pancakes', category: 'all-day-breakfast', photo: 'choc-chip-pancakes', price: '260', description: 'Pancakes with Nutella and chocolate chips.' },
  { slug: 'pistachio-pancakes', name: 'Stack of 3 Pistachio Pancakes', category: 'all-day-breakfast', photo: 'pancakes', price: '295', description: 'Three fluffy pancakes topped with pistachio cream.', tags: ['new', 'veg'] },
  { slug: 'nutella-crepe', name: 'Nutella Crepe', category: 'all-day-breakfast', photo: 'nutella-crepe', price: '235', description: 'Warm and thin crepe filled with decadent Nutella chocolate.' },
  { slug: 'blue-spirulina-bowl', name: 'Blue Spirulina Chia Yoghurt Bowl', category: 'all-day-breakfast', photo: 'blue-spirulina-bowl', price: '260', description: 'Full fat milk, blue spirulina powder, chia seeds, Greek yogurt topped with nuts and granola.', tags: ['veg'] },
  { slug: 'plain-greek-yogurt', name: 'Plain Greek Yogurt', category: 'all-day-breakfast', photo: 'granola-parfait', price: '160', description: 'Homemade plain Greek yogurt with chia seeds.', tags: ['veg'] },
  { slug: 'greek-yogurt-granola', name: 'Greek Yogurt With Granola', category: 'all-day-breakfast', photo: 'granola-parfait', price: '220', description: 'Creamy Greek yogurt served with crunchy granola and honey.', tags: ['veg'] },
  { slug: 'classic-overnight-oats', name: 'Classic Overnight Oats', category: 'all-day-breakfast', photo: 'classic-overnight-oats', price: '160', description: 'Oats, chia seeds, cinnamon and honey.', tags: ['veg'] },
  { slug: 'granola-parfait', name: 'Granola Parfait With Seasonal Fruits', category: 'all-day-breakfast', photo: 'granola-parfait', price: '215', description: "Beano's homemade granola, Greek yogurt, fresh seasonal fruits and honey.", tags: ['veg'] },

  // Sandwiches
  { slug: 'pesto-tunacado', name: 'Pesto Tunacado', category: 'sandwiches', photo: 'spicy-tuna-avocado', price: '275', description: 'Tuna, avocado, pesto sauce, mayonnaise, lettuce, cucumber, carrots and peppers in brown panini bread.' },
  { slug: 'sriracha-chicken', name: 'Sriracha Chicken', category: 'sandwiches', photo: 'sriracha-chicken', price: '295', description: 'Grilled chicken, cheddar cheese, red pepper, mayonnaise, jalapeño peppers, lettuce and vinaigrette.', tags: ['spicy'] },
  { slug: 'croque-monsieur', name: 'Croque Monsieur', category: 'sandwiches', photo: 'croque-monsieur', price: '250', description: 'Smoked turkey slices, cheddar cheese and mustard on toasted white bread.' },
  { slug: 'fresh-roast-beef', name: 'Fresh Roast Beef', category: 'sandwiches', photo: 'fresh-roast-beef', price: '295', description: 'Roast beef, cheddar cheese, lettuce, mustard and mayonnaise in multi-grain brown bread.' },
  { slug: 'halloumi-simit', name: 'Haloumi With Vegetables Simit', category: 'sandwiches', photo: 'halloumi-simit', price: '305', description: 'Grilled halloumi cheese, grilled tomatoes, arugula leaves, and grilled bell peppers in whole wheat simit.', tags: ['veg'] },
  { slug: 'honey-mustard-turkey', name: 'Honey Mustard With Turkey', category: 'sandwiches', photo: 'honey-mustard-turkey', price: '315', description: 'Roasted turkey breast, honey mustard sauce and arugula leaves on toasted brown bread.' },
  { slug: 'mexican-chicken-wrap', name: 'Mexican Chicken Wrap', category: 'sandwiches', photo: 'mexican-wrap', price: '250', description: 'Grilled chicken breast, bell peppers, mozzarella, cheddar, taco seasoning and yogurt sauce in wrap.' },
  { slug: 'roasted-turkey', name: 'Roasted Turkey', category: 'sandwiches', photo: 'roasted-turkey', price: '320', description: 'Roasted Turkey with Cheddar Cheese, Fresh Vegetables & Mint Sauce in Brown Panini.', tags: ['popular'] },
  { slug: 'smoked-salmon-avocado', name: 'Smoked Salmon Avocado', category: 'sandwiches', photo: 'smoked-salmon-sandwich', price: '395', description: 'Smoked Salmon with Avocado Paste, Tartar Sauce, Pickled Cucumber, Arugula and Capers in Baguette.' },
  { slug: 'spicy-tuna-avocado', name: 'Spicy Avocado Tuna', category: 'sandwiches', photo: 'spicy-tuna-avocado', price: '295', description: 'Tuna with avocado slices, hot sauce, jalapenos, and chili sauce in sourdough bread.', tags: ['spicy'] },
  { slug: 'panino-chicken', name: 'Panini Chicken', category: 'sandwiches', photo: 'panino-chicken', price: '280', description: 'Grilled chicken breast, melted mozzarella cheese, roasted tomatoes, pesto sauce in focaccia bread.', tags: ['popular'] },
  { slug: 'hot-honey-halloumi', name: 'Hot Honey Halloumi Sandwich', category: 'sandwiches', photo: 'hot-honey-halloumi', price: '325', description: 'Grilled halloumi cheese slices with avocado, rocca leaves, fresh tomato and sriracha honey sauce in baguette.', tags: ['veg'] },
  { slug: 'half-halloumi-hot-honey', name: '1/2 Halloumi With Hot Honey Sandwich', category: 'sandwiches', photo: 'hot-honey-halloumi', price: '195', description: 'Half grilled halloumi cheese with avocado, rocca, fresh tomato and sriracha honey sauce in baguette.', tags: ['veg'] },
  { slug: 'half-sriracha-chicken', name: '1/2 Sriracha Chicken', category: 'sandwiches', photo: 'sriracha-chicken', price: '180', description: 'Half grilled chicken, cheddar cheese, red pepper, mayonnaise, jalapeno peppers and greens.', tags: ['spicy'] },
  { slug: 'half-pesto-tuncado', name: '1/2 Pesto Tuncado', category: 'sandwiches', photo: 'spicy-tuna-avocado', price: '165', description: 'Half tuna, avocado, pesto sauce, mayonnaise, lettuce and peppers in brown panini bread.' },
  { slug: 'half-spicy-tuna-avocado', name: '1/2 Spicy Tuna & Avocado', category: 'sandwiches', photo: 'spicy-tuna-avocado', price: '180', description: 'Half tuna with avocado slices, hot sauce, jalapenos, and chili pepper sauce in sourdough bread.', tags: ['spicy'] },
  { slug: 'half-smoked-salmon-avocado', name: '1/2 Smoked Salmon Avocado', category: 'sandwiches', photo: 'smoked-salmon-sandwich', price: '240', description: 'Half smoked salmon with avocado paste, tartar sauce, pickled cucumber, arugula and capers in baguette.' },
  { slug: 'half-panini-chicken', name: '1/2 Panini Chicken', category: 'sandwiches', photo: 'panino-chicken', price: '170', description: 'Half grilled chicken breast, melted mozzarella, roasted tomatoes and pesto sauce in focaccia.' },
  { slug: 'half-fresh-roast-beef', name: '1/2 Fresh Roast Beef', category: 'sandwiches', photo: 'fresh-roast-beef', price: '180', description: 'Half roast beef, cheddar cheese, lettuce, mustard and mayonnaise in multi-grain brown bread.' },
  { slug: 'half-roasted-turkey-chicken', name: '1/2 Roasted Turkey chicken', category: 'sandwiches', photo: 'roasted-turkey', price: '195', description: 'Half roasted turkey with cheddar cheese, fresh vegetables and mint sauce in brown panini bread.' },
  { slug: 'chicken-bbq', name: 'Chicken BBQ', category: 'sandwiches', photo: 'panino-chicken', price: '190', description: 'Chicken breast, caramelized onions, fresh thyme, mayonnaise, BBQ sauce and red apple vinegar.' },
  { slug: 'salmon-wasabi', name: 'Salmon Wasabi', category: 'sandwiches', photo: 'smoked-salmon-sandwich', price: '250', description: 'Smoked salmon, cucumber, black sesame seed, fresh dill, wasabi powder and mayonnaise.' },
  { slug: 'tuna-sriracha', name: 'Tuna Sriracha', category: 'sandwiches', photo: 'sriracha-chicken', price: '190', description: 'Tuna, cheddar cheese and light mayonnaise.', tags: ['spicy'] },
  { slug: 'honey-mustard-chicken', name: 'Honey Mustard Chicken', category: 'sandwiches', photo: 'honey-mustard-turkey', price: '190', description: 'Grilled chicken breast, fresh red apple, honey mustard and mayonnaise.' },

  // Salads & Bowls
  { slug: 'chinese-noodles-salad', name: 'Chinese Noodles Salad', category: 'salads-bowls', photo: 'superfood-salad', price: '350', description: 'White & red cabbage, carrots, cucumber, noodles, Asian chicken, sesame seeds and roasted black beans with Asian sauce.' },
  { slug: 'labneh-dates-salad', name: 'Labneh & Dates Salad', category: 'salads-bowls', photo: 'superfood-salad', price: '350', description: 'Red and green lettuce, pitted dates, roasted red peppers, labneh, sunflower seeds, avocado and caramelized walnuts.', tags: ['veg'] },
  { slug: 'tuna-salad', name: 'Tuna Jalapeño Salad', category: 'salads-bowls', photo: 'tuna-salad', price: '315', description: 'Tuna pieces, sweet corn, red & yellow pepper, red onion, jalapeño, black beans, mayonnaise, Greek yogurt & lemon.', tags: ['spicy'] },
  { slug: 'superfood-salad', name: 'Superfood Salad', category: 'salads-bowls', photo: 'superfood-salad', price: '280', description: 'Mixed lettuce, baby arugula, baby spinach, cucumber, zucchini, artichoke, quinoa, lentils & creamy lemon sauce.', tags: ['veg'] },
  { slug: 'halloumi-corn-salad', name: 'Halloumi Grilled Corn Salad', category: 'salads-bowls', photo: 'halloumi-corn-salad', price: '315', description: 'Grilled halloumi cheese, roasted carrots, sweet corn, avocado, red cabbage & greens with pomegranate molasses.', tags: ['veg'] },
  { slug: 'asian-chicken-salad', name: 'Asian Chicken Salad', category: 'salads-bowls', photo: 'asian-chicken-salad', price: '350', description: 'Tandoori chicken, shredded lettuce, red leaf lettuce, arugula, mushrooms with roasted almonds & Asian soya dressing.', tags: ['popular'] },
  { slug: 'apple-almond-chicken', name: 'Apple Almond Chicken', category: 'salads-bowls', photo: 'apple-almond-salad', price: '315', description: 'Grilled chicken breast, cucumber, green pepper, lettuce and arugula covered with almond flakes.' },
  { slug: 'chicken-caesar-salad', name: 'Chicken Caesar Salad', category: 'salads-bowls', photo: 'caesar-salad', price: '325', description: 'Grilled chicken breast, parmesan cheese, toasted bread and fresh iceberg lettuce topped with homemade Caesar dressing.' },
  { slug: 'south-of-the-border-salad', name: 'South Of Boarder Salad', category: 'salads-bowls', photo: 'south-of-the-border-salad', price: '350', description: 'Grilled chicken strips, cucumber, sweet corn, red kidney beans with cheddar cheese and lettuce in a taco basket.' },
  { slug: 'chicken-satay-bowl', name: 'Warm Chicken Satay Bowl', category: 'salads-bowls', photo: 'satay-bowl', price: '375', description: 'Chicken, rice, carrots, grilled bell pepper, zucchini, sweet corn, caramelized onions with Asian sauce.', tags: ['popular'] },
  { slug: 'apple-almond-salad', name: 'Apple Almond Salad (Without Chicken)', category: 'salads-bowls', photo: 'apple-almond-salad', price: '250', description: 'Baby spinach, romaine, baby arugula, fresh basil, black raisins & green apple topped with flaked almonds.', tags: ['veg'] },
  { slug: 'caesar-salad', name: 'Caesar Salad (Without Chicken)', category: 'salads-bowls', photo: 'caesar-salad', price: '260', description: 'Parmesan cheese, red & green lettuce and croutons with Caesar dressing.', tags: ['veg'] },
  { slug: 'mini-superfood-salad', name: 'Mini Superfood Salad', category: 'salads-bowls', photo: 'superfood-salad', price: '170', description: 'Mini portion of mixed greens, quinoa, lentils, artichoke and creamy lemon sauce.', tags: ['veg'] },
  { slug: 'mini-halloumi-corn-salad', name: 'Mini Halloumi Grilled Corn Salad', category: 'salads-bowls', photo: 'halloumi-corn-salad', price: '190', description: 'Mini portion with grilled halloumi, roasted carrots, sweet corn and avocado.', tags: ['veg'] },
  { slug: 'mini-warm-chicken-satay-bowl', name: 'Mini Warm Chicken Satay Bowl', category: 'salads-bowls', photo: 'satay-bowl', price: '225', description: 'Mini portion of warm chicken, rice, grilled veggies and Asian sauce.' },
  { slug: 'mini-apple-almond-salad', name: 'Mini Apple Almond Salad', category: 'salads-bowls', photo: 'apple-almond-salad', price: '150', description: 'Mini portion of spinach, arugula, green apple and flaked almonds.', tags: ['veg'] },
  { slug: 'mini-chicken-caesar-salad', name: 'Mini Chicken Caesar Salad', category: 'salads-bowls', photo: 'caesar-salad', price: '190', description: 'Mini portion of grilled chicken, parmesan, croutons and Caesar dressing.' },

  // Desserts
  { slug: 'rocher-tart', name: 'Mini Rocher Tart', category: 'desserts', photo: 'rocher-tart', price: '95', description: 'Mini chocolate tart filled with Rocher chocolate paste and fresh cream, topped with caramelized hazelnuts.' },
  { slug: 'raspberry-tart', name: 'Mini Raspberry Tart', category: 'desserts', photo: 'raspberry-tart', price: '95', description: 'Mini white tart filled with cream cheese and raspberry filling, topped with white chocolate.' },
  { slug: 'apple-pie-tart', name: 'Mini Apple Pie Tart', category: 'desserts', photo: 'apple-pie-tart', price: '95', description: 'Apple tart filled with warm spiced apple caramel.' },
  { slug: 'chocolate-fondant', name: 'Chocolate Fondant Cake', category: 'desserts', photo: 'choc-fondant', price: '160', description: 'Warm chocolate fondant with a molten centre.' },
  { slug: 'chocolate-fondant-ice-cream', name: 'Chocolate Fondant Cake & Ice Cream', category: 'desserts', photo: 'choc-fondant', price: '245', description: 'Warm chocolate fondant topped with vanilla ice cream and chocolate sauce.' },
  { slug: 'date-walnut-tart', name: 'Date Walnut Tart', category: 'desserts', photo: 'date-walnut-tart', price: '190', description: 'A sweet tart filled with dates and walnuts for a rich flavor.' },
  { slug: 'chocolate-fudge', name: 'Chocolate Fudge Cake', category: 'desserts', photo: 'chocolate-fudge', price: '175', description: 'Rich chocolate fudge cake with Maltesers.' },
  { slug: 'carrot-cake', name: 'Carrot Cake', category: 'desserts', photo: 'carrot-cake', price: '205', description: 'Layer of moist carrot cake filled with cream cheese frosting.' },
  { slug: 'classic-cheesecake', name: 'Classic Cheesecake', category: 'desserts', photo: 'classic-cheesecake', price: '190', description: 'Classic baked cheesecake with a biscuit crust.' },
  { slug: 'triple-layer-cheesecake', name: 'Triple Layer Cheesecake', category: 'desserts', photo: 'triple-layer-cheesecake', price: '220', description: 'Triple layer cheesecake with caramelized hazelnuts.' },
  { slug: 'honey-cake', name: 'Honey Cake', category: 'desserts', photo: 'honey-cake', price: '175', description: 'Thin layers of honey cake filled with fresh cream topped with caramel and cinnamon.', tags: ['popular'] },
  { slug: 'mini-mango-can-cake', name: 'Mini Mango Can Cake', category: 'desserts', photo: 'honey-cake', price: '150', description: 'Mini can cake with layers of mango cream, topped with mango pieces.' },
  { slug: 'mini-tiramisu-can-cake', name: 'Mini Tiramisu Can Cake', category: 'desserts', photo: 'honey-cake', price: '150', description: 'Mini can cake layered with tiramisu cream, topped with cocoa powder.' },
  { slug: 'mini-pina-colada-can-cake', name: 'Mini Pina Colada Can Cake', category: 'desserts', photo: 'honey-cake', price: '150', description: 'Small can cake with pineapple and coconut cream, topped with caramelized pineapple.' },

  // Bakes & Cakes
  { slug: 'plain-croissant', name: 'Plain Croissant', category: 'bakes-cakes', photo: 'plain-croissant', price: '115', description: 'Layers of flaky, buttery puff pastry with a light and fluffy texture.' },
  { slug: 'cheese-thyme-croissant', name: 'Cheese & Thyme Pocket', category: 'bakes-cakes', photo: 'cheese-thyme-croissant', price: '125', description: 'Croissants with butter filled with delicious cheese and thyme.' },
  { slug: 'cheese-olive-parcel', name: 'Cheese & Olive Parcel', category: 'bakes-cakes', photo: 'cheese-olive-parcel', price: '125', description: 'A richly buttered croissant with a delicious filling of cheese and olives.' },
  { slug: 'brownies', name: 'Brownies', category: 'bakes-cakes', photo: 'brownies', price: '125', description: 'Decadent brownies made with chocolate and butter topped with a crispy coating.' },
  { slug: 'sable-sticks', name: 'Sable Sticks', category: 'bakes-cakes', photo: 'plain-croissant', price: '125', description: 'Sablé stick coated with premium Belgian dark & white chocolate & lotus.' },
  { slug: 'marble-cake', name: 'Marble Cake', category: 'bakes-cakes', photo: 'marble-cake', price: '120', description: 'Soft tender vanilla and chocolate marble cake.' },

  // Bars
  { slug: 'chocolate-cashew-granola-bar', name: 'Chocolate Cashew Bar', category: 'bars', photo: 'chocolate-cashew-granola-bar', price: '160', description: 'Natural Belgian chocolate with milk, cashew, cashew butter, honey and oats.' },
  { slug: 'peanut-butter-granola-bar', name: 'Peanut Butter Bar', category: 'bars', photo: 'peanut-butter-granola-bar', price: '105', description: 'Coconut flakes, peanuts, peanut butter, honey and rice crispy with oats.' },
  { slug: 'almond-granola-bar', name: 'Almond & Granola Bar', category: 'bars', photo: 'almond-granola-bar', price: '105', description: 'Almond, almond butter, honey, crispy rice flakes with oats and coconut oil.' },
  { slug: 'vegan-protein-bar', name: 'Vegan Protein Bar', category: 'bars', alsoIn: ['pro-offers'], photo: 'vegan-protein-bar', price: '100', description: 'Vegan bar packed with nuts and dried fruits, sweetened with dates and no added sugar.', tags: ['vegan', 'protein'] },
  { slug: 'keto-protein-bar', name: 'Keto Protein Bar', category: 'bars', alsoIn: ['pro-offers'], photo: 'keto-protein-bar', price: '100', description: 'Rich chocolate keto bar with no added sugar and low carbohydrates.', tags: ['protein'] },

  // Chocolate Bars
  { slug: 'dark-chocolate', name: 'Dark Belgian Chocolate', category: 'chocolate-bars', photo: 'dark-chocolate', price: '140', description: 'Rich Belgian dark chocolate bar.' },
  { slug: 'hazelnut-belgian-chocolate', name: 'Hazelnut Belgian Chocolate', category: 'chocolate-bars', photo: 'milk-chocolate', price: '140', description: 'Belgian chocolate with roasted hazelnuts.' },
  { slug: 'salted-caramel-belgian-chocolate', name: 'Salted Caramel Belgian Chocolate', category: 'chocolate-bars', photo: 'milk-chocolate', price: '130', description: 'Belgian chocolate with salted caramel.' },

  // Chips & Nuts
  { slug: 'sea-salt-chips', name: 'Sea Salt Chips', category: 'chips-nuts', photo: 'crisps', price: '45', description: 'Lightly salted potato chips.' },
  { slug: 'sweet-chili-chips', name: 'Sweet Chili Chips', category: 'chips-nuts', photo: 'crisps', price: '45', description: 'Sweet chili flavoured potato chips.' },
  { slug: 'sweet-lemon-chips', name: 'Sweet Lemon Chips', category: 'chips-nuts', photo: 'crisps', price: '45', description: 'Sweet lemon flavoured potato chips.' },
  { slug: 'chili-lemon-nuts', name: 'Chili & Lemon Nuts', category: 'chips-nuts', photo: 'crisps', price: '50', description: 'Chili pepper and lemon roasted peanuts.', tags: ['spicy'] },
  { slug: 'barbrcue-nuts', name: 'Barbecue Nuts', category: 'chips-nuts', photo: 'crisps', price: '50', description: 'Barbecue flavoured roasted peanuts.' },

  // Hot Beverages
  { slug: 'tea', name: 'Tea', category: 'hot-beverages', photo: 'tea', price: '65', description: 'Aromatic blend of premium tea leaves.' },
  { slug: 'milk-tea', name: 'Milk Tea', category: 'hot-beverages', photo: 'tea', price: '85', description: 'Freshly brewed, perfectly balanced milk tea.' },
  { slug: 'hot-apple-cider', name: 'Hot Apple Cider', category: 'hot-beverages', photo: 'hot-apple-cider', price: '105', description: 'Warm apple juice served with cinnamon sticks.' },
  { slug: 'golden-healer', name: 'Golden Healer', category: 'hot-beverages', photo: 'golden-healer', price: '110', description: 'Turmeric, cinnamon, ginger and milk with coconut oil.' },
  { slug: 'hot-ginger-blue-spirulina', name: 'Hot Ginger Blue Spirulina', category: 'hot-beverages', photo: 'blue-spirulina-smoothie', price: '175', description: 'Blue spirulina powder with ginger and full cream milk.' },
  { slug: 'nuts-sahlab', name: 'Nuts Sahlab', category: 'hot-beverages', photo: 'golden-healer', price: '130', description: 'Traditional sahlab with cinnamon and nuts floating on foamy milk.' },
  { slug: 'french-hot-chocolate', name: 'French Hot Chocolate', category: 'hot-beverages', photo: 'french-hot-chocolate', price: '185', description: 'A rich and creamy hot chocolate crafted for cozy winter vibes.' },
  { slug: 'salted-vanilla-hot-chocolate', name: 'Salted Vanilla Hot Chocolate', category: 'hot-beverages', photo: 'salted-vanilla-hot-chocolate', price: '175', description: 'Hot steamed chocolate milk with a salted vanilla flavour.', tags: ['new'] },
  { slug: 'salted-caramel-hot-chocolate', name: 'Salted Caramel Hot Chocolate', category: 'hot-beverages', photo: 'hot-choc-salted-caramel', price: '195', description: 'Rich hot chocolate with a salted caramel finish.', tags: ['new'] },

  // Merchandise
  { slug: 'thermal-mug-beanos', name: 'Thermal Mug Beanos', category: 'merchandise', photo: 'travel-mug', price: '560', description: 'Insulated thermal mug for warm drinks.' },
  { slug: 'stainless-steel-flask', name: 'Stainless Steel Flask', category: 'merchandise', photo: 'travel-mug', price: '460', description: 'Double-wall flask for warm & cold drinks.' },

  // Protein Shakes
  { slug: 'power-punch', name: 'Power Punch', category: 'protein-shakes', alsoIn: ['pro-offers'], photo: 'power-punch', price: '230', description: 'Vanilla whey protein Limitless Alpha, full cream milk, banana, dates, Greek yogurt & cinnamon.', tags: ['protein'] },
  { slug: 'post-workout', name: 'Post Workout', category: 'protein-shakes', alsoIn: ['pro-offers'], photo: 'green-giant', price: '275', description: 'Vanilla whey protein Limitless Alpha, full cream milk, dates, bananas & Greek yogurt.', tags: ['protein'] },
  { slug: 'ripped-berry', name: 'Ripped Berry', category: 'protein-shakes', alsoIn: ['pro-offers'], photo: 'ripped-berry', price: '230', description: 'Vanilla whey protein Limitless Alpha, full cream milk, banana, strawberry & flax seeds.', tags: ['protein'] },
  { slug: 'green-giant', name: 'Green Giant', category: 'protein-shakes', alsoIn: ['pro-offers'], photo: 'green-giant', price: '230', description: 'Vanilla whey protein Limitless Alpha, spinach, banana, apple, yogurt & chia seeds.', tags: ['protein', 'new'] },

  // Cookies
  { slug: 'cookies', name: 'Chocolate Chip Cookie', category: 'cookies', photo: 'cookies', price: '105', description: 'Classic cookie studded with rich chocolate chips and a hint of salt.' },
  { slug: 'chocolate-hazelnut-cookie', name: 'Chocolate Hazelnut Cookie', category: 'cookies', photo: 'chocolate-hazelnut-cookie', price: '105', description: 'Made with rich chocolate and crispy hazelnuts baked to perfection.' },
  { slug: 'salted-dark-chocolate-pistachio-cookie', name: 'Salted Dark Chocolate Pistachio Cookie', category: 'cookies', photo: 'chocolate-hazelnut-cookie', price: '105', description: 'Rich dark chocolate cookie swirled with smooth pistachio sauce and chocolate chips.' },
  { slug: 'vegan-cookie', name: 'Vegan Cookie', category: 'cookies', photo: 'vegan-cookie', price: '120', description: 'Gluten-free, dairy-free cookie with oats, chia, flax, almond seeds, cranberries and walnuts.', tags: ['vegan'] },
  { slug: 'oatmeal-cookie', name: 'Oats Cookies', category: 'cookies', photo: 'oatmeal-cookie', price: '105', description: 'Rich oats cookies loaded with wholegrain oats and a hint of vanilla.', tags: ['popular'] },
  { slug: 'brownie-cookie-gluten-free', name: 'Gluten-Free Brownie Cookie', category: 'cookies', photo: 'brownie-cookie-gluten-free', price: '125', description: 'Rich cookie with brownie taste, made entirely gluten-free.' },

  // Beano's Coffee Packs
  { slug: 'coffee-beans', name: 'Coffee Beans', category: 'coffee-packs', photo: 'beanos-coffee-200', price: '500', description: "100% Arabica premium beans, crafted specifically for Beano's." },
  { slug: 'brazilian-capsules', name: 'Arabica Capsules', category: 'coffee-packs', photo: 'capsules', price: '375', description: '100% Arabica capsules, compatible with Nespresso machines.' },
  { slug: 'decaf-capsules', name: 'Decaf Capsules', category: 'coffee-packs', photo: 'decaf-capsules', price: '375', description: 'Decaf coffee capsules compatible with Nespresso machines.' },
  { slug: 'turkish-light-plain-coffee', name: "Beano's Turkish Light Plain Coffee 200 g", category: 'coffee-packs', photo: 'plain-turkish-coffee', price: '275', description: 'Light plain-roasted Turkish coffee, finely ground with a smooth and balanced flavor.' },
  { slug: 'turkish-light-stuffed-coffee', name: "Beano's Turkish Light Stuffed Coffee 200 g", category: 'coffee-packs', photo: 'blended-turkish-coffee', price: '320', description: 'Light-roasted Turkish coffee blended with aromatic spices.' },
  { slug: 'turkish-medium-plain-coffee', name: "Beano's Turkish Medium Plain Coffee 200 g", category: 'coffee-packs', photo: 'plain-turkish-coffee', price: '275', description: 'Medium-roasted Turkish coffee, finely ground with a rich and balanced flavor.' },
  { slug: 'beanos-ground-coffee-250', name: 'Beanos Ground Coffee 250 Gm', category: 'coffee-packs', photo: 'beanos-coffee-200', price: '565', description: "Beano's signature ground Arabic coffee, 250 g." },

  // Soft Drinks
  { slug: 'red-bull', name: 'Red Bull', category: 'soft-drinks', photo: 'red-bull', price: '100', description: 'Energy boost with caffeine, taurine, and B-complex vitamins.' },
  { slug: 'red-bull-zero', name: 'Red Bull Zero', category: 'soft-drinks', photo: 'red-bull', price: '100', description: 'Red Bull Zero with zero sugar.' },
  { slug: 'sugar-free-red-bull', name: 'Sugar Free Red Bull', category: 'soft-drinks', photo: 'red-bull', price: '100', description: 'Red Bull without sugar.' },
  { slug: 'coconut-red-bull', name: 'Coconut Red Bull', category: 'soft-drinks', photo: 'red-bull', price: '100', description: 'Red Bull with tropical coconut flavour.' },
  { slug: 'coca-cola-can', name: 'Coca Cola Can', category: 'soft-drinks', photo: 'soft-drinks', price: '80', description: 'Refreshing Coca-Cola served ice-cold in a can.' },
  { slug: 'coca-cola-zero-can', name: 'Coca-Cola Zero Can', category: 'soft-drinks', photo: 'soft-drinks', price: '80', description: 'Coca-Cola Zero with zero sugar and zero calories.' },
  { slug: 'mineral-water', name: 'Mineral Water', category: 'soft-drinks', photo: 'mineral-water', price: '25', description: 'Still mineral water.' },
  { slug: 'puvana-premium-water', name: 'Puvana Premium Natural Pure Water', category: 'soft-drinks', photo: 'mineral-water', price: '110', description: 'Premium natural pure water with a refreshing and smooth taste.' },
  { slug: 'puvana-sparkling-water-medium', name: 'Puvana Sparkling Water Medium', category: 'soft-drinks', photo: 'sparkling-water', price: '110', description: 'Refreshing medium sparkling water with fine bubbles.' },
]

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)
export const bySlug = (slug: string) => MENU.find((d) => d.slug === slug)
export const itemsInCategory = (id: CategoryId) => MENU.filter((d) => d.category === id || d.alsoIn?.includes(id))
export const countByCategory = (id: CategoryId) => itemsInCategory(id).length

// The signatures that lead the homepage rail
export const SIGNATURES = [
  'cappuccino',
  'caramel-macchiato',
  'pistachio-latte',
  'iced-spanish-latte',
  'salted-caramel-frappe',
  'iced-matcha-latte',
  'poached-eggs-salmon',
  'classic-pancakes',
  'sriracha-chicken',
  'smoked-salmon-avocado',
  'chicken-satay-bowl',
  'honey-cake',
  'triple-layer-cheesecake',
  'plain-croissant',
]

// The Winter Edit
export const WINTER_EDIT = ['pistachio-latte', 'salted-caramel-hot-chocolate', 'iced-pistachio-latte', 'salted-caramel-frappe']

export const WINTER_STORY = {
  eyebrow: "What's new",
  title: 'The Winter Edit is here.',
  body: 'Pistachio, salted caramel and honey spice are back for the season. The new winter menu is at every Beano’s, while it lasts.',
  bullets: ['New Pistachio Latte and Iced Pistachio Latte', 'Salted Caramel Frappe with honeycomb pieces', 'Salted Caramel Hot Chocolate, made extra rich'],
  cta: 'Browse the full menu',
}

// ---------------------------------------------------------------------------
// Home page copy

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

export const INTRO = {
  eyebrow: 'We are Beano’s',
  title: 'Built around our love for coffee, food',
  titleAccent: '& feeling good.',
  body: [
    "Beano's is an energetic hub of flavour, fun and meaningful connections. A modern, welcoming place that feels like your own zone, whether you are catching up with friends, getting work done, or simply slowing down.",
    'Every cup starts with our signature blend of 100% Arabica beans. Every plate comes from a kitchen and in-house bakery that bake and cook fresh, all day.',
  ],
  cta: 'Read our story',
}

export const WAY = {
  items: [
    { title: '100% Arabica', body: 'Our signature blend, brewed smooth and full-bodied.' },
    { title: 'Baked in house', body: 'Croissants, cakes and cookies, fresh through the day.' },
    { title: 'Breakfast all day', body: 'Pancakes, poached eggs and foul, whenever you wake up.' },
    { title: 'Room to stay', body: 'Big tables, familiar faces and your usual order.' },
  ],
}

export const SIGNATURES_COPY = {
  eyebrow: 'Signatures',
  title: 'The usuals.',
  body: 'Everyday favourites from the winter menu. Filter by mood, then scroll the rail.',
}

export const CATEGORIES_COPY = {
  eyebrow: 'The menu',
  title: 'Pick a craving.',
  body: 'All your Beano’s favourites, organized by mood and craving. Every price is on the card.',
}

export const ZONE_COPY = {
  eyebrow: 'Locations',
  title: 'Find your zone.',
  body: "From Maadi to Alexandria, there is a Beano's near the people you love. Twenty-two cafés across Egypt, each with its own corner for you.",
}

export const EXPERIENCE = {
  eyebrow: 'The Beano’s experience',
  title: 'Made for coffee.',
  titleAccent: 'Built for company.',
  body: "Beano's is more than a coffee stop. It is where the day slows down, plans come together and familiar faces say hello. Your table is waiting.",
  moments: [
    { n: '01', title: 'Catch up', body: 'Big tables, good coffee and room for the whole group.' },
    { n: '02', title: 'Get things done', body: 'A corner, a flat white and the headspace to focus.' },
    { n: '03', title: 'Slow down', body: 'Dessert, a refill, no rush. Stay as long as you like.' },
  ],
}

// ---------------------------------------------------------------------------
// Story

export const STORY = {
  eyebrow: 'Our story',
  title: 'The place that grows',
  titleAccent: 'with you.',
  lead: "We are Beano's — built around our love for coffee, food & feeling good. Since we opened our doors in Cairo, Beano's has grown into an everyday habit for people across Egypt.",
  body: [
    "Energetic connections are at the heart of everything we do. We believe a café should be more than a place to grab a cup — it should be a haven of modern comfort and warmth, designed to make you feel right at your zone.",
    "That is why we bake in house, source locally and pull every espresso from our signature blend of 100% Arabica beans. Coffee, food and feeling good — together.",
  ],
  values: [
    { n: '01', title: 'Energetic connections', body: 'A welcoming, vibrant room where friends, colleagues and families meet, work and celebrate.' },
    { n: '02', title: 'Freshly made, every day', body: 'An in-house bakery, a full kitchen and a coffee bar that pulls each cup to order.' },
    { n: '03', title: 'Your everyday zone', body: 'A familiar place that grows with you — from a first coffee to a favourite table.' },
  ],
}

export const GEM = {
  eyebrow: 'A special branch',
  title: "Beano's at the Grand Egyptian Museum",
  body: 'At GEM, the cosy neighbourhood café grows into something monumental. A sculpted brass banyan tree of pierced sheets hangs over a counter of rough-cut Aswan granite, custom alabaster lights glow overhead, and blue glass drawn with papyrus recalls the Nile.',
  bullets: [
    { title: 'Alabaster light', body: 'Custom sun-disc lights made from Egyptian alabaster.' },
    { title: 'Brass banyan tree', body: 'The wish-granting tree of Egyptian soil, folded in perforated brass.' },
    { title: 'Blue glass of the Nile', body: 'Papyrus drawings in deep blue, echoing the river.' },
    { title: 'Aswan granite', body: 'A counter cut from rough Aswan granite.' },
  ],
  note: 'Daily 09:00 – 18:00, and until 22:00 on Saturday and Wednesday.',
  photos: ['gem-tree', 'gem-interior', 'gem-granite'],
}

// ---------------------------------------------------------------------------
// Locations (Cairo, Giza, New Cairo, 6th of October, Alexandria)

export type LocationFeature = 'Outdoor Seating' | 'Work Friendly' | 'Drive-Thru' | 'All-Day Breakfast' | 'Open Now'

export interface BranchCard {
  id: string
  name: string
  city: 'Cairo' | 'Giza' | 'Alexandria'
  area: string
  address: string
  hours: string
  phone: string
  photo: string
  featured?: boolean
  features: string[]
  tags: LocationFeature[]
  maps: string
  blurb: string
}

const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const BRANCH_CARDS: BranchCard[] = [
  {
    id: 'gem',
    name: 'Grand Egyptian Museum (GEM)',
    city: 'Giza',
    area: 'GEM / Pyramids',
    address: 'Atrium Court, Grand Egyptian Museum, Giza',
    hours: '9:00 AM - 11:00 PM Daily',
    phone: '+20 12X XXX XXXX',
    photo: 'gem-interior',
    featured: true,
    features: ['Indoor & Outdoor Seating', 'Cultural Ambiance', 'Work-Friendly', 'Wheelchair Accessible'],
    tags: ['Open Now', 'Outdoor Seating', 'Work Friendly', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Grand Egyptian Museum Giza"),
    blurb: 'A brass banyan tree, alabaster light and blue glass inspired by the Nile.',
  },
  {
    id: 'maadi-degla',
    name: 'Maadi — Degla (210 St.)',
    city: 'Cairo',
    area: 'Maadi',
    address: '10 St. & Road 210, Degla, Maadi, Cairo',
    hours: '8:00 AM - Midnight',
    phone: '+20 2 25XX XXXX',
    photo: 'maadi-exterior',
    features: ['Outdoor Garden Terrace', 'Work Friendly', 'All-Day Breakfast'],
    tags: ['Open Now', 'Outdoor Seating', 'Work Friendly', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Maadi Degla Cairo"),
    blurb: 'A leafy neighbourhood spot with a garden terrace and the orange Beano’s seal at the gate.',
  },
  {
    id: 'zamalek',
    name: 'Zamalek — Al Sheikh Al Marsafi',
    city: 'Cairo',
    area: 'Zamalek',
    address: 'Al Sheikh Al Marsafi St. (Near Gezira Club), Zamalek',
    hours: '8:00 AM - Midnight',
    phone: '+20 2 27XX XXXX',
    photo: 'zamalek-interior',
    features: ['Shaded Sidewalk Seating', 'Cozy Workspaces', 'Fresh Bakery'],
    tags: ['Open Now', 'Outdoor Seating', 'Work Friendly', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Zamalek Al Sheikh Al Marsafi Cairo"),
    blurb: 'Warm wood, terrazzo and the glow of our neon sign — made for long catch-ups.',
  },
  {
    id: 'new-cairo-90',
    name: 'New Cairo — 90 St. & Drive-Thru',
    city: 'Cairo',
    area: 'New Cairo',
    address: 'Mobil Station South 90th St. (opp. EDNC), Lake Town, District 5 & U-Venues',
    hours: '7:30 AM - Midnight',
    phone: '+20 10X XXX XXXX',
    photo: 'maadi-garden',
    features: ['New Drive-Thru Window', 'Large Outdoor Terrace', 'Fast Wi-Fi'],
    tags: ['Open Now', 'Outdoor Seating', 'Work Friendly', 'Drive-Thru', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe New Cairo 90 St Lake Town"),
    blurb: 'Including our brand-new Tagamoa Drive-Thru pickup window opposite EDNC Mall.',
  },
  {
    id: 'sheikh-zayed',
    name: 'El Sheikh Zayed — Zayed 2000',
    city: 'Giza',
    area: 'El Sheikh Zayed',
    address: 'Zayed 2000, Beverly Hills & Walk Of Cairo, El Sheikh Zayed',
    hours: '7:30 AM - Midnight',
    phone: '+20 10X XXX XXXX',
    photo: 'gem-tree',
    features: ['Outdoor Seating', 'Family Friendly', 'All-Day Breakfast'],
    tags: ['Open Now', 'Outdoor Seating', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe El Sheikh Zayed Zayed 2000"),
    blurb: 'Sunlit courtyards across Zayed 2000, Beverly Hills and Walk Of Cairo.',
  },
  {
    id: 'downtown',
    name: 'Downtown — Mohamed Mahmoud St.',
    city: 'Cairo',
    area: 'Downtown',
    address: 'Mohamed Mahmoud St., Downtown, Cairo',
    hours: '8:00 AM - Midnight',
    phone: '+20 2 23XX XXXX',
    photo: 'zamalek-interior',
    features: ['Historic Streetfront', 'Work Friendly', 'All-Day Breakfast'],
    tags: ['Open Now', 'Work Friendly', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Downtown Mohamed Mahmoud Cairo"),
    blurb: 'Classic Cairo energy right in the heart of Downtown.',
  },
  {
    id: 'nasr-city',
    name: 'Nasr City — Makram Ebeid St.',
    city: 'Cairo',
    area: 'Nasr City',
    address: 'Makram Ebeid St., Nasr City, Cairo',
    hours: '8:00 AM - Midnight',
    phone: '+20 2 22XX XXXX',
    photo: 'gem-granite',
    features: ['Indoor Lounge', 'Work Friendly', 'All-Day Breakfast'],
    tags: ['Open Now', 'Work Friendly', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Nasr City Makram Ebeid Cairo"),
    blurb: 'Your everyday coffee and breakfast hub on Makram Ebeid.',
  },
  {
    id: 'dokki',
    name: 'Dokki — Mossadak St.',
    city: 'Giza',
    area: 'Dokki',
    address: 'Mossadak St., Dokki, Giza',
    hours: '8:00 AM - Midnight',
    phone: '+20 2 33XX XXXX',
    photo: 'maadi-exterior',
    features: ['Cozy Indoor Seating', 'Work Friendly', 'Fresh Bakery'],
    tags: ['Open Now', 'Work Friendly', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Dokki Mossadak Giza"),
    blurb: 'A neighbourhood staple on Mossadak St. for study sessions and catch-ups.',
  },
  {
    id: 'madinaty',
    name: 'Madinaty — Central Park',
    city: 'Cairo',
    area: 'Madinaty',
    address: 'Central Park & Drive Thru Gate 2, Madinaty',
    hours: '7:30 AM - Midnight',
    phone: '+20 10X XXX XXXX',
    photo: 'maadi-garden',
    features: ['Drive-Thru Gate 2', 'Central Park View', 'Outdoor Seating'],
    tags: ['Open Now', 'Outdoor Seating', 'Drive-Thru', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Madinaty Central Park"),
    blurb: 'Grab your morning coffee at Drive-Thru Gate 2 or linger in Central Park.',
  },
  {
    id: 'october',
    name: '6th of October — Malls & Palm Hills',
    city: 'Giza',
    area: '6th of October',
    address: 'Mall of Arabia, Mall of Egypt, Dandy Mall, Swell Lake & Palm Hills',
    hours: '9:00 AM - Midnight',
    phone: '+20 10X XXX XXXX',
    photo: 'gem-interior',
    features: ['5 West Cairo Branches', 'Outdoor Seating', 'Family Friendly'],
    tags: ['Open Now', 'Outdoor Seating', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe 6th of October Mall of Arabia"),
    blurb: 'Five convenient stops across 6th of October, from Mall of Arabia to Palm Hills.',
  },
  {
    id: 'alexandria',
    name: 'Alexandria — Glim & Alex City Center',
    city: 'Alexandria',
    area: 'Alexandria',
    address: 'Glim & Alex City Center, Alexandria',
    hours: '8:00 AM - Midnight',
    phone: '+20 3 58XX XXXX',
    photo: 'zamalek-interior',
    features: ['Coastal Breeze', 'Work Friendly', 'All-Day Breakfast'],
    tags: ['Open Now', 'Outdoor Seating', 'Work Friendly', 'All-Day Breakfast'],
    maps: mapsUrl("Beano's Cafe Alexandria Glim"),
    blurb: 'By the Mediterranean in Glim and inside Alex City Center.',
  },
]

export const MORE_LOCATIONS_LIST = [
  'Nasr City (Makram Ebeid St.)',
  'Dokki (Mossadak St.)',
  'District 5 (New Cairo)',
  'Madinaty (Central Park)',
  'Mall of Arabia (6th of October)',
  'Mall of Egypt',
  'Swell Lake',
  'Walk of Cairo',
  'Beverly Hills',
  'Alexandria (Glim & City Center)',
]

export const AREAS = ['Maadi', 'Zamalek', 'Downtown', 'Dokki', 'Nasr City', 'New Cairo', 'U-Venues', 'Lake Town', 'Madinaty', 'Sheikh Zayed', 'Beverly Hills', 'Walk of Cairo', '6th of October', 'Alexandria', 'Glim', 'GEM']

// ---------------------------------------------------------------------------
// Contact

export const CONTACT = {
  topics: ['Say hello', 'Feedback on a visit', 'Catering and group orders', 'Partnerships and press'],
  title: 'Say hello.',
  body: "Questions about a branch, a big group order or a party? Send us a note and the team will get back to you. For today's hours and new drops, the fastest place to find us is Instagram.",
  note: 'This form is a demo. Messages are checked and acknowledged, but they are not stored or sent to the café yet.',
}

// ---------------------------------------------------------------------------
// Footer

export const FOOTER = {
  blurb: "Coffee, food and good company. The place that grows with you, at 22 cafés across Egypt.",
  newsletter: { title: 'New drops, first.', body: 'One email a month with new menu items and seasonal news.' },
  orderLinks: [
    { label: 'Order on Talabat', href: SITE.talabat },
    { label: 'Order on Elmenus', href: SITE.elmenus },
  ],
  socialLinks: [
    { label: 'Instagram @beanoscafe', href: SITE.instagram },
    { label: 'Facebook /beanoscafe', href: SITE.facebook },
  ],
}
