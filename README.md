# Beano's Café

A brand site for Beano's Café (Egypt): coffee, food and good company.
The art direction comes from Beano's own identity: the orange `f36a22`
lowercase wordmark, warm cream paper, espresso-brown bands and flat, outlined
"sticker" shapes with hard shadows. No glass blur, no gradient blobs, no
decorative icon stickers. Display type is Gabarito (chunky, rounded, matching
the wordmark) and body type is Instrument Sans. Headlines are lowercase, like
the wordmark. Real Beano's product photos, cut-outs and café interiors do the
visual work.

- **Home** (`/`): full-bleed hero with a real photo of Beano's Zamalek behind
  the headline (flat espresso veil for contrast), one orange ticker,
  intro with a ruled "what we do" strip, signature rail with category chips
  (scroll-snap), a menu index list for the 10 collections, the espresso
  "Made for coffee. Built for company." band with real Zamalek / GEM / Maadi
  photos, the Winter Edit panel, Find your zone, and a closing call to action.
- **Menu** (`/menu`): 246 real menu items from the Winter menu and the full
  egmenus listing, with category
  chips (kept in the URL, e.g. `/menu?cat=coffee`), live search with an
  announced result count, EGP prices and empty state. Order buttons point to
  Talabat and Elmenus.
- **Our Story** (`/story`): brand story, three values in ruled columns, the
  Grand Egyptian Museum branch feature and a real-photo gallery.
- **Locations** (`/locations`): featured cafés plus every branch grouped by
  area, each with a Google Maps directions link.
- **Contact** (`/contact`): social and delivery links, and a contact form
  that validates on the page and in the Worker, moves focus to the first
  invalid field and focuses the success message.
- **404** page.

## Design rules applied

These follow the UI/UX guidelines in the supplied design-engineering pack,
adapted from a SaaS dashboard to a café brand site:

- **Flat, brand-led surfaces.** Orange, cream, peach and espresso only, in
  flat fills. Borders are 1.5–2px espresso, corners are 10–26px, and buttons
  carry a hard offset shadow that presses in on click.
- **One type and icon system.** Gabarito + Instrument Sans; Lucide icons only,
  no emoji, no random icon stickers. No italic display accents.
- **No dead controls.** Cards are not links; every button and row goes
  somewhere real.
- **Contrast checked.** Orange text on cream uses `orange-ink` (#b23c05);
  cream text never sits on brand orange; primary buttons use orange with
  espresso text, or `orange-deep` (#c2450a) behind cream. Focus rings are
  two-tone (espresso outline + orange halo) so they show on light and dark
  surfaces.
- **Motion that explains.** Short staggered hero entrance, small once-only
  scroll reveals, one ticker (pauses on hover, stops under reduced motion),
  scroll progress bar. No parallax, no floating loops, no spinning seals.
- **Touch and keyboard.** Controls are at least 44px tall. The mobile menu is
  a modal sheet: focus moves in, Tab is trapped, Escape closes it, focus
  returns to the trigger, and page scroll locks while open.
- **Deliberate layouts.** Mobile, tablet and desktop each get their own
  composition; the 320px viewport is checked for horizontal overflow.

## Run it

```sh
bun install
bun run dev        # Vite + the Worker in workerd
bun run build      # dist/client (assets) + dist/food_ordering/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/data.ts` holds every string, price and photo name.** Start there:
  `SITE`, `NAV`, `CATEGORIES`, `MENU` (price, description, tags), `HERO`,
  `INTRO`, `WAY`, `SIGNATURES_COPY`, `CATEGORIES_COPY`, `ZONE_COPY`,
  `EXPERIENCE`, `WINTER_STORY`, `STORY`, `GEM`, `GALLERY`, `REGIONS`,
  `FEATURED_BRANCHES`, `CONTACT` and `FOOTER`.
- **Photos** live in `public/images/`:
  - `products/` — real Beano's menu photos from the Beano's Café page on
    egmenus.com (Talabat photos), 600×400 WebP. `productPhoto(name)`
    maps a name to its file; cards blend the light photo background in with
    `mix-blend-multiply` (`.cutout`).
  - `cutouts/` — transparent product cut-outs (kept for future use).
  - `places/` — real branch photography (Maadi, Zamalek, GEM).
  - `beanos/` — official wordmark (`logo.png`, `logo-cream.png`) and the
    orange seal (`logo-badge.png`).
- **Tokens** are in `src/styles.css` under `@theme`: `orange` (#f36a22, sampled
  from the wordmark), `orange-ink`, `orange-deep`, `flame` (#fc4d03, the wall
  seal), `espresso` (#24150f), `cocoa`, `cream` (#fbf4ea), `shell`, `peach`,
  `butter`, `cobalt`, `ink`, `muted`, `line`, `line-strong`; radii
  `tile`/`card`/`panel`; shadows `hard`/`hard-sm`. Reusable `.btn`, `.field`,
  `.text-link` and `.label` classes are in the same file.
- **Motion** helpers are in `src/components/Motion.tsx` (`Reveal`, `Marquee`,
  `ScrollProgress`).
- **Pages** are in `src/pages/`, routes in `src/App.tsx`, shared UI pieces in
  `src/components/Ui.tsx`, the product card in `src/components/ProductCard.tsx`,
  and nav/footer in `src/components/Layout.tsx`.
- **Validation** is in `src/shared/validation.ts` and is shared by the forms
  and the Worker.

### Worker routes (`src/worker/index.ts`)

| Route | Does | Returns |
| --- | --- | --- |
| `GET /api/health` | Health check | `200 { ok: true }` |
| `GET /api/menu` | Categories and items with prices | `200` |
| `POST /api/contact` | Validates a contact message | `201` with a reference, `422` with `fieldErrors` |
| `POST /api/subscribe` | Validates a newsletter email | `201`, or `422` with `fieldErrors` |

A body that is not a JSON object returns `400`; any other `/api/*` path
returns a JSON `404`. Nothing is stored: forms are a demo acknowledgement. To
make them real, call an email service (for example Resend) from the route and
keep the key in Sites secrets.

### Content notes

- Product photos come from the Beano's Café listing on egmenus.com. Five
  items that are not on that listing keep an older photo: Salted Caramel Hot
  Chocolate, Oreo Milkshake, Banana Bread, Salted Caramel Chocolate Cake and
  Dubai Pistachio Tart. Tuna Salad and Upside Down Cheesecake are not listed
  there, so they use the closest real Beano's photo (Tuna Jalapeño Salad and
  Triple Layer Cheesecake).
- Menu names, descriptions and EGP prices follow Beano's Winter menu (24.12)
  PDF; prices include VAT and exclude a 12% service charge. Items were added
  from the PDF in December 2026 (breakfast, sandwiches, salads, matcha, hot and
  iced drinks, add-ons, desserts, cookies, smoothies, shakes, soft drinks,
  bars, chocolate and coffee packs).
- New photos come from the same egmenus.com listing where it has the item. A
  few new items share the closest real Beano's photo: Americano (American
  Coffee), Cortado (Flat White), Labneh & Zaatar Wrap (Mexican Chicken Wrap),
  Greek Poached Eggs (Poached Eggs with Smoked Salmon), Coco Dates Açaí (Blue
  Spirulina Bowl), Pistachio Pancakes (Classic Pancakes), Chicken Pesto (Panino
  Chicken), Feta & Fig and Avocado Pomegranate Salads (Superfood Salad), Vanilla
  Madeleine and Latte Cake (Honey Cake), Caramelized Walnut Brownie and
  Brownie Brittle (Brownies), Mini Lemon Berry Tart (Mini Rocher Tart), Fruit
  Smoothie (Strawberry Smoothie), Immunity Booster (Orange Juice), Pink
  Lemonade (Strawberry Juice), S'mores Latte (Café Mocha), Pumpkin Spice Latte
  and dairy milk alternative (Café Latte), Cinnamon Spanish Latte (Spanish
  Latte), Iced Honey Cinnamon Latte and Creamy Banana Latte (Iced Latte), Iced
  S'mores Latte and Cold Coffee Salted Brownie (Iced Salted Brownie Cold Foam),
  Cold Coffee Sea Salt Caramel (Salted Caramel Frappe), Hot Salted Vanilla and
  Hot White Chocolate Matcha (Hot Matcha Latte), Iced Banana Bread and Iced
  White Chocolate Matcha (Iced Matcha), sugar-free chocolate bars (Milk and
  Dark Chocolate), Crisp Protein Bar (Keto Protein Bar), Granola Jar (Granola
  Parfait), and the add-ons in the Coffee collection. Triple Layer Cheesecake
  has its own real photo; Upside Down Cheesecake also shows that Triple Layer
  photo.
- Iced matcha prices follow the Winter menu grid: the range is iced to cold
  foam (cold foam costs 40 EGP more).
- Branch names and areas follow the Winter menu. Opening hours vary by branch;
  the GEM hours are the published GEM page hours.
- No phone number or email address is shown because none is verified — use the
  contact form and the official social channels.
