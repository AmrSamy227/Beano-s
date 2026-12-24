import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import { Marquee, Reveal } from '../components/Motion'
import { ProductCard } from '../components/ProductCard'
import { ActionLink, CtaBand, SectionLabel } from '../components/Ui'
import {
  AREAS,
  bySlug,
  CATEGORIES,
  CATEGORIES_COPY,
  countByCategory,
  EXPERIENCE,
  HERO,
  INTRO,
  MARQUEE,
  placePhoto,
  SIGNATURES,
  SIGNATURES_COPY,
  WAY,
  ZONE_COPY,
  type CategoryId,
  type Product,
} from '../data'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { cx, useDocumentTitle } from '../lib/hooks'
import { SEASONAL_CAMPAIGN, WHATS_HAPPENING } from '../seasonal'

// ---------------------------------------------------------------------------
// Hero (Editorial Magazine Spread + Interactive Three.js 3D Coffee Sculpture)

const HERO_BACKGROUNDS = [
  {
    src: '/images/places/hero-zamalek-wide.png',
    alt: "Inside Beano's in Zamalek: the orange neon wordmark, menu boards and a stone café counter",
    pictured: "Pictured: Beano's Zamalek, Cairo",
  },
  {
    src: '/images/places/hero-maadi-wide.png',
    alt: "Outside Beano's in Maadi: warm brick facade, greenery and the orange Beano's Café seal",
    pictured: "Pictured: Beano's Maadi, Cairo",
  },
]

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const [bgIndex] = useState(() => (Math.random() < 0.5 ? 0 : 1))
  const activeBg = HERO_BACKGROUNDS[bgIndex]

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-line', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        clearProps: 'transform,opacity',
      }).from(
        '.hero-fade',
        {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        '-=0.38',
      )
    },
    { scope: heroRef },
  )

  return (
    <section ref={heroRef} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-espresso pt-20 text-cream">
      {/* Randomly selected expanded Beano's hero photo with espresso veil */}
      <img
        src={activeBg.src}
        alt={activeBg.alt}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-espresso/65" aria-hidden />

      <div className="container-page flex flex-col justify-center py-8 md:py-12">
        <div className="max-w-[700px]">
          <p className="hero-fade label text-cream/90">
            <span className="inline-block size-2 bg-butter" aria-hidden />
            {HERO.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.8rem,1rem+5.6vw,5.4rem)] leading-[0.9] font-extrabold tracking-[-0.035em] text-cream lowercase">
            <span className="hero-line block">{HERO.line1}</span>
            <span className="hero-line block">{HERO.line2}</span>
            <span className="hero-line mt-1 block">
              <span className="inline-block -rotate-1 bg-orange px-2.5 pb-1 text-espresso">{HERO.line3}</span>
            </span>
          </h1>

          <p className="hero-fade mt-5 max-w-[480px] text-[16.5px] leading-[1.7] text-cream">{HERO.body}</p>

          <div className="hero-fade mt-6 flex flex-wrap items-center gap-3">
            <ActionLink to="/menu" size="lg">
              {HERO.primary}
            </ActionLink>
            <ActionLink to="/locations" variant="outline-light" size="lg" icon={<MapPin className="size-4" aria-hidden />} arrow={false}>
              {HERO.secondary}
            </ActionLink>
          </div>

          <ul className="hero-fade mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold text-cream/85">
            {HERO.meta.map((m, i) => (
              <li key={m} className="flex items-center gap-3">
                {i > 0 && <span className="inline-block size-1.5 rounded-full bg-cream/50" aria-hidden />}
                {m}
              </li>
            ))}
          </ul>

          <p className="hero-fade mt-6 hidden text-[12px] font-semibold tracking-[0.14em] text-cream/85 uppercase md:block">
            {activeBg.pictured}
          </p>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// What we do strip

function Intro() {
  return (
    <section className="container-page py-14 md:py-20">
      <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <SectionLabel n="01">{INTRO.eyebrow}</SectionLabel>
          <Reveal>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,1.4rem+4.1vw,4.2rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
              {INTRO.title} <span className="text-orange-ink">{INTRO.titleAccent}</span>
            </h2>
          </Reveal>
        </div>
        <div>
          {INTRO.body.map((p, i) => (
            <Reveal key={p} delay={0.06 * i}>
              <p className={cx('mt-4 max-w-[540px] text-[16.5px] leading-[1.75] first:mt-0', i === 0 ? 'text-cocoa' : 'text-muted')}>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.12}>
            <Link to="/story" className="text-link mt-5">
              {INTRO.cta}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>

      <dl className="mt-12 grid gap-6 border-t-2 border-espresso pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {WAY.items.map((item, i) => (
          <div key={item.title} className={cx('lg:px-6', i === 0 && 'lg:pl-0', i > 0 && 'lg:border-l lg:border-espresso/15')}>
            <dt className="font-display text-[20px] leading-tight font-bold text-espresso">{item.title}</dt>
            <dd className="mt-1.5 max-w-[250px] text-[14px] leading-relaxed text-muted">{item.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Signature rail

const RAIL_CHIPS: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'hot-coffee', label: 'Hot Coffee' },
  { id: 'iced-coffee', label: 'Iced Coffee' },
  { id: 'all-day-breakfast', label: 'Breakfast' },
  { id: 'sandwiches', label: 'Sandwiches' },
  { id: 'desserts', label: 'Desserts' },
]

function SignaturesRail() {
  const [chip, setChip] = useState<'all' | CategoryId>('all')
  const railRef = useRef<HTMLDivElement>(null)
  const signatures = SIGNATURES.map(bySlug).filter(Boolean) as Product[]
  const visible = chip === 'all' ? signatures : signatures.filter((item) => item.category === chip)

  const scrollBy = (dir: number) => railRef.current?.scrollBy({ left: dir * Math.min(railRef.current.clientWidth * 0.8, 760), behavior: 'smooth' })

  return (
    <section className="border-y-[1.5px] border-espresso/12 bg-shell py-14 md:py-20">
      <div className="container-page">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel n="02">{SIGNATURES_COPY.eyebrow}</SectionLabel>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,1.4rem+4.1vw,4.2rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
              {SIGNATURES_COPY.title}
            </h2>
            <p className="mt-3 max-w-[440px] text-[15.5px] leading-relaxed text-muted">{SIGNATURES_COPY.body}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll signatures left"
              className="grid size-11 place-items-center rounded-[12px] border-2 border-espresso bg-cream text-espresso transition-colors hover:bg-espresso hover:text-cream"
            >
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Scroll signatures right"
              className="grid size-11 place-items-center rounded-[12px] border-2 border-espresso bg-orange text-espresso transition-colors hover:bg-butter"
            >
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter signatures by category">
          {RAIL_CHIPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setChip(c.id)
                railRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
              }}
              aria-pressed={chip === c.id}
              className={cx(
                'inline-flex h-11 shrink-0 items-center rounded-[10px] border-[1.5px] px-4 text-[13.5px] font-semibold transition-colors',
                chip === c.id ? 'border-espresso bg-espresso text-cream' : 'border-espresso/20 bg-cream text-espresso/80 hover:border-espresso',
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div
          ref={railRef}
          tabIndex={0}
          role="region"
          aria-label="Signature items"
          className="no-scrollbar -mx-1 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pt-1 pb-4"
        >
          {visible.map((item) => (
            <div key={item.slug} className="w-[264px] shrink-0 snap-start sm:w-[292px]">
              <ProductCard item={item} />
            </div>
          ))}
        </div>

        <div className="mt-4">
          <ActionLink to="/menu" variant="dark">
            See the full menu
          </ActionLink>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Menu index (curated editorial index of main collections)

const FEATURED_INDEX_IDS: CategoryId[] = [
  'hot-coffee',
  'iced-coffee',
  'matcha',
  'all-day-breakfast',
  'sandwiches',
  'salads-bowls',
  'bakes-cakes',
  'desserts',
  'iced-beverages',
  'coffee-packs',
]

function CategoriesIndex() {
  const featuredCats = FEATURED_INDEX_IDS.map((id) => CATEGORIES.find((c) => c.id === id)!).filter(Boolean)
  return (
    <section className="container-page py-14 md:py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel n="03">{CATEGORIES_COPY.eyebrow}</SectionLabel>
          <h2 className="mt-3 font-display text-[clamp(2.3rem,1.4rem+4.1vw,4.2rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
            {CATEGORIES_COPY.title}
          </h2>
        </div>
        <p className="max-w-[360px] text-[15px] leading-relaxed text-muted">{CATEGORIES_COPY.body}</p>
      </div>

      <ul className="mt-9 border-t-2 border-espresso">
        {featuredCats.map((c, i) => (
          <li key={c.id} className="border-b border-espresso/15">
            <Link
              to={`/menu?cat=${c.id}`}
              className="group grid min-h-[72px] grid-cols-[2rem_1fr_auto] items-center gap-x-3 gap-y-1 px-2 py-4 transition-colors hover:bg-espresso hover:text-cream sm:grid-cols-[3rem_1fr_1fr_auto] sm:gap-x-6 sm:px-4"
            >
              <span className="font-display text-[15px] font-bold text-orange-ink tabular-nums group-hover:text-orange">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-display text-[clamp(1.3rem,1.05rem+1vw,1.9rem)] leading-none font-bold text-espresso lowercase group-hover:text-cream">{c.short}</span>
              <span className="hidden text-[14px] leading-snug text-muted group-hover:text-cream/70 sm:block">{c.blurb}</span>
              <span className="flex items-center gap-3 text-[13px] font-semibold whitespace-nowrap text-muted group-hover:text-cream/85">
                {countByCategory(c.id)} items
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Experience (espresso band with real café photography)

const SPACES = [
  { src: placePhoto('zamalek-interior'), label: 'Zamalek', line: 'Warm wood, terrazzo and the neon glow.' },
  { src: placePhoto('gem-tree'), label: 'Grand Egyptian Museum', line: 'A brass banyan tree folded from pierced sheets.' },
  { src: placePhoto('maadi-garden'), label: 'Maadi', line: 'Garden seating in the shade of the palms.' },
]

function ExperienceBand() {
  const bandRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.exp-photo-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: bandRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    },
    { scope: bandRef },
  )

  return (
    <section ref={bandRef} className="bg-espresso py-14 text-cream md:py-20">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionLabel n="04" tone="cream">
              {EXPERIENCE.eyebrow}
            </SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-[clamp(2.5rem,1.5rem+4.6vw,4.8rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-cream lowercase">
                {EXPERIENCE.title}
                <span className="block text-orange">{EXPERIENCE.titleAccent}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <p className="max-w-[430px] text-[16px] leading-[1.75] text-cream/70">{EXPERIENCE.body}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {SPACES.map((s) => (
            <figure key={s.label} className="exp-photo-card group">
              <div className="overflow-hidden rounded-tile border border-cream/15">
                <img
                  src={s.src}
                  alt={`Beano's ${s.label}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3">
                <p className="label text-orange">{s.label}</p>
                <p className="mt-1 text-[14px] leading-snug text-cream/70">{s.line}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-cream/15 pt-8 md:grid-cols-3">
          {EXPERIENCE.moments.map((m, i) => (
            <Reveal key={m.n} delay={i * 0.06} className="flex items-start gap-4">
              <span className="pt-1 font-display text-[15px] font-bold text-orange tabular-nums">{m.n}</span>
              <div>
                <h3 className="font-display text-[24px] leading-tight font-bold text-cream">{m.title}</h3>
                <p className="mt-1.5 max-w-[300px] text-[14.5px] leading-relaxed text-cream/70">{m.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Level 2: What's Happening at Beano's (Horizontal carousel on mobile, 3-col on desktop)

function WhatsHappeningBand() {
  return (
    <section className="container-page py-12 md:py-16">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel n="04">What&apos;s Happening</SectionLabel>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,1.4rem+3.8vw,3.9rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
            fresh at <span className="text-orange-ink">beano&apos;s.</span>
          </h2>
        </div>
        <p className="max-w-[380px] text-[14.5px] leading-relaxed text-muted">
          Seasonal pours, matcha bar favourites, and our landmark cafés across Egypt.
        </p>
      </div>

      <div className="no-scrollbar -mx-2 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
        {WHATS_HAPPENING.map((card, i) => (
          <Reveal key={card.id} delay={i * 0.06} className="w-[84vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none">
            <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border-[1.5px] border-espresso/15 bg-shell transition-colors hover:border-espresso">
              <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 rounded-full bg-espresso px-3 py-1 text-[10.5px] font-bold tracking-[0.08em] text-cream uppercase">
                  {card.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-[20px] leading-[1.15] font-extrabold text-espresso">{card.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-cocoa">{card.description}</p>
                <div className="mt-auto pt-4">
                  <Link
                    to={card.ctaTo}
                    className="inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-bold text-orange-ink transition-colors hover:text-crimson"
                  >
                    {card.ctaLabel}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Level 3: Configurable Seasonal / Christmas Edit (Warm festive pine & crimson accents)

function SeasonalEditBand() {
  if (!SEASONAL_CAMPAIGN.enabled) return null
  const items = SEASONAL_CAMPAIGN.productSlugs.map(bySlug).filter(Boolean) as Product[]

  return (
    <section id="winter" className="container-page py-12 md:py-16">
      <div className="relative overflow-hidden rounded-panel border-2 border-espresso bg-gradient-to-br from-[#f8e7d4] via-peach to-[#f3d6c8] p-5 shadow-hard md:p-10 lg:p-12">
        {/* Subtle festive pine-branch silhouette in top-right corner */}
        <svg
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -right-3 w-40 text-[#1f4d36]/15 md:w-52"
        >
          <path d="M170 10 C125 22, 85 42, 35 80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M140 22 L120 8 M132 26 L146 44 M110 35 L90 22 M102 40 L114 60 M80 52 L60 40 M72 56 L82 78" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="122" cy="34" r="4" fill="#9e1b32" opacity="0.5" />
          <circle cx="88" cy="54" r="4" fill="#9e1b32" opacity="0.5" />
        </svg>

        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1f4d36]/25 bg-[#1f4d36] px-3.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-cream uppercase">
              <span className="inline-block size-1.5 rounded-full bg-butter" aria-hidden />
              {SEASONAL_CAMPAIGN.badge}
            </span>

            <Reveal>
              <h2 className="mt-4 font-display text-[clamp(2.3rem,1.4rem+3.6vw,3.8rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
                {SEASONAL_CAMPAIGN.title}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-4 max-w-[420px] text-[15.5px] leading-[1.7] text-cocoa">{SEASONAL_CAMPAIGN.subtitle}</p>
            </Reveal>
            <ul className="mt-6 flex flex-col gap-3">
              {SEASONAL_CAMPAIGN.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px] leading-snug font-medium text-espresso">
                  <span className="mt-[6px] inline-block size-2 shrink-0 rounded-full bg-crimson" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <ActionLink to={SEASONAL_CAMPAIGN.ctaTo} variant="dark">
                {SEASONAL_CAMPAIGN.ctaLabel}
              </ActionLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {items.map((item) => (
              <ProductCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Find your zone

function FindYourZone() {
  const shown = AREAS.slice(0, 10)
  return (
    <section className="container-page py-14 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <SectionLabel n="06">{ZONE_COPY.eyebrow}</SectionLabel>
          <Reveal>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,1.5rem+4.4vw,4.6rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-espresso lowercase">
              {ZONE_COPY.title}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[460px] text-[16.5px] leading-[1.75] text-muted">{ZONE_COPY.body}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-6 flex flex-wrap gap-2">
              {shown.map((a) => (
                <li key={a}>
                  <Link
                    to="/locations"
                    className="inline-flex min-h-11 items-center rounded-[10px] border-[1.5px] border-espresso/20 bg-shell px-4 text-[13.5px] font-semibold text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                  >
                    {a}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/locations" className="inline-flex min-h-11 items-center rounded-[10px] bg-orange px-4 text-[13.5px] font-bold text-espresso transition-colors hover:bg-butter">
                  +{AREAS.length - shown.length} more
                </Link>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-7">
              <ActionLink to="/locations" variant="dark">
                All locations
              </ActionLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <figure className="overflow-hidden rounded-panel border-2 border-espresso bg-cream shadow-hard">
            <img
              src={placePhoto('maadi-exterior')}
              alt="The entrance to Beano's in Maadi with the orange seal on the wall"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t-2 border-espresso bg-orange px-4 py-3 text-espresso">
              <span className="font-display text-[16px] leading-none font-bold">Maadi · Degla</span>
              <span className="text-[12.5px] font-semibold">Garden terrace &amp; indoor seating</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------

export function Home() {
  useDocumentTitle('')
  // Ensure ScrollTrigger refreshes cleanly on mount
  useGSAP(() => {
    ScrollTrigger.refresh()
  }, [])

  return (
    <>
      <Hero />
      <div className="border-y-2 border-espresso bg-orange py-3 text-espresso" aria-hidden>
        <Marquee items={MARQUEE} />
      </div>
      <Intro />
      <SignaturesRail />
      <CategoriesIndex />
      <WhatsHappeningBand />
      <ExperienceBand />
      <SeasonalEditBand />
      <FindYourZone />
      <CtaBand />
    </>
  )
}
