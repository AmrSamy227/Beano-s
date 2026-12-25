import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import { DrinkShowcase3D } from '../components/DrinkShowcase3D'
import { Marquee, Reveal } from '../components/Motion'
import { ProductCard } from '../components/ProductCard'
import { ActionLink, CtaBand, SectionLabel } from '../components/Ui'
import {
  AREAS,
  bySlug,
  CATEGORIES,
  CATEGORIES_COPY,
  EXPERIENCE,
  HERO,
  INTRO,
  itemsInCategory,
  MARQUEE,
  placePhoto,
  productPhoto,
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
    <section className="relative z-10 bg-cream py-10 sm:py-14 md:py-20">
      <div className="container-page">
        {/* Top Editorial Split */}
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-14">
          <div>
            <SectionLabel n="01">{INTRO.eyebrow}</SectionLabel>
            <Reveal>
              <h2 className="mt-3 font-display text-[clamp(2rem,1.25rem+3.6vw,4rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
                {INTRO.title} <span className="text-orange-ink">{INTRO.titleAccent}</span>
              </h2>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.05}>
              <p className="max-w-[540px] text-[15px] leading-[1.6] text-cocoa sm:text-[16.5px] sm:leading-[1.7]">
                {INTRO.body[0]}
              </p>
            </Reveal>

            {INTRO.body[1] && (
              <Reveal delay={0.1}>
                <p className="mt-2.5 max-w-[540px] text-[14px] leading-[1.6] text-muted sm:mt-3 sm:text-[15.5px]">
                  {INTRO.body[1]}
                </p>
              </Reveal>
            )}

            <Reveal delay={0.14}>
              <Link
                to="/story"
                className="mt-4 inline-flex items-center gap-2 rounded-full border-[1.5px] border-espresso bg-shell px-4 py-2 text-[13.5px] font-bold text-espresso transition-colors hover:bg-espresso hover:text-cream"
              >
                {INTRO.cta}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* 2x2 Bento Pillar Grid on Mobile / 4-Col on Desktop */}
        <dl className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-3.5 lg:grid-cols-4 lg:gap-4">
          {WAY.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="flex h-full flex-col rounded-[16px] border-[1.5px] border-espresso/12 bg-shell p-3.5 transition-colors hover:border-espresso/40 sm:p-5">
                <span className="font-display text-[11px] font-extrabold tracking-[0.12em] text-orange-ink tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <dt className="mt-1.5 font-display text-[16px] leading-[1.15] font-extrabold text-espresso sm:text-[19px]">
                  {item.title}
                </dt>
                <dd className="mt-1.5 text-[12.5px] leading-[1.45] text-muted sm:text-[13.5px] sm:leading-relaxed">
                  {item.body}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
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
  const [openCat, setOpenCat] = useState<CategoryId | null>(null)
  const [hoveredCat, setHoveredCat] = useState<CategoryId | null>(null)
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
        {featuredCats.map((c, i) => {
          const isOpen = openCat === c.id
          const isHovered = hoveredCat === c.id && !isOpen
          const catItems = itemsInCategory(c.id)
          const previewItem =
            catItems.find((item) => item.tags?.includes('popular') || item.tags?.includes('new')) ?? catItems[0]
          const shownItems = catItems.slice(0, 8)

          return (
            <li
              key={c.id}
              onMouseEnter={() => setHoveredCat(c.id)}
              onMouseLeave={() => setHoveredCat((prev) => (prev === c.id ? null : prev))}
              className="relative border-b border-espresso/15"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`craving-panel-${c.id}`}
                onClick={() => setOpenCat((prev) => (prev === c.id ? null : c.id))}
                className={cx(
                  'group grid min-h-[72px] w-full grid-cols-[2rem_1fr_auto] items-center gap-x-3 gap-y-1 px-2 py-4 text-left transition-colors sm:grid-cols-[3rem_1fr_1fr_auto] sm:gap-x-6 sm:px-4',
                  isOpen ? 'bg-espresso text-cream' : 'hover:bg-espresso hover:text-cream',
                )}
              >
                <span
                  className={cx(
                    'font-display text-[15px] font-bold tabular-nums',
                    isOpen ? 'text-orange' : 'text-orange-ink group-hover:text-orange',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={cx(
                    'font-display text-[clamp(1.3rem,1.05rem+1vw,1.9rem)] leading-none font-bold lowercase',
                    isOpen ? 'text-cream' : 'text-espresso group-hover:text-cream',
                  )}
                >
                  {c.short}
                </span>
                <span
                  className={cx(
                    'hidden text-[14px] leading-snug sm:block',
                    isOpen ? 'text-cream/75' : 'text-muted group-hover:text-cream/70',
                  )}
                >
                  {c.blurb}
                </span>
                <span
                  className={cx(
                    'flex items-center gap-2.5 text-[13px] font-semibold whitespace-nowrap',
                    isOpen ? 'text-cream/90' : 'text-muted group-hover:text-cream/85',
                  )}
                >
                  {catItems.length} items
                  <ChevronDown
                    className={cx('size-4 transition-transform duration-200', isOpen && 'rotate-180 text-orange')}
                    aria-hidden
                  />
                </span>
              </button>

              {/* Desktop Hover Popup Window (shows 1 featured product, disappears on unhover) */}
              {isHovered && previewItem && (
                <div
                  role="tooltip"
                  className="pointer-events-none absolute right-14 bottom-[calc(100%-10px)] z-30 hidden w-[300px] overflow-hidden rounded-[18px] border-2 border-espresso bg-shell shadow-hard lg:block"
                >
                  <div className="flex items-center gap-3.5 p-3.5">
                    <div className="size-20 shrink-0 overflow-hidden rounded-[12px] border border-espresso/10 bg-white p-1.5">
                      <img
                        src={productPhoto(previewItem.photo)}
                        alt={previewItem.name}
                        className="cutout size-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-full bg-peach px-2 py-0.5 text-[9.5px] font-extrabold tracking-[0.08em] text-orange-ink uppercase">
                        Featured in {c.short}
                      </span>
                      <p className="mt-1 truncate font-display text-[16px] leading-tight font-extrabold text-espresso">
                        {previewItem.name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-muted">{previewItem.description}</p>
                      <p className="mt-1.5 font-display text-[14.5px] font-extrabold text-crimson tabular-nums">
                        EGP {previewItem.price}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* FAQ-style Accordion Panel with small product cards */}
              {isOpen && (
                <div
                  id={`craving-panel-${c.id}`}
                  className="border-t border-espresso/15 bg-shell/75 px-3 py-5 sm:px-6 sm:py-6"
                >
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {shownItems.map((item, idx) => (
                      <Link
                        key={item.slug}
                        to={`/menu?cat=${c.id}`}
                        className={cx(
                          'group/card flex items-center gap-3 rounded-[14px] border-[1.5px] border-espresso/15 bg-white p-2.5 transition-all hover:-translate-y-0.5 hover:border-espresso',
                          idx >= 4 && 'hidden sm:flex',
                        )}
                      >
                        <div className="size-14 shrink-0 overflow-hidden rounded-[10px] bg-shell p-1">
                          <img
                            src={productPhoto(item.photo)}
                            alt={item.name}
                            loading="lazy"
                            className="cutout size-full object-contain transition-transform duration-300 group-hover/card:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-[14.5px] leading-tight font-bold text-espresso">
                            {item.name}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[11.5px] text-muted">{item.description}</p>
                          <p className="mt-1 font-display text-[13px] font-extrabold text-orange-ink tabular-nums">
                            EGP {item.price}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-espresso/10 pt-3.5">
                    <p className="text-[12.5px] font-medium text-muted">
                      <span className="sm:hidden">Showing {Math.min(4, catItems.length)} of {catItems.length}</span>
                      <span className="hidden sm:inline">Showing {shownItems.length} of {catItems.length} items in {c.short}</span>
                    </p>
                    <Link
                      to={`/menu?cat=${c.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-[12.5px] font-bold text-cream transition-colors hover:bg-orange hover:text-espresso"
                    >
                      View all {catItems.length} items
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              )}
            </li>
          )
        })}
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
  const mobileRailRef = useRef<HTMLDivElement>(null)
  const [activeSpace, setActiveSpace] = useState(0)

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

  const selectMobileSpace = (idx: number) => {
    setActiveSpace(idx)
    const rail = mobileRailRef.current
    if (!rail) return
    const target = rail.children[idx] as HTMLElement | undefined
    if (target) {
      rail.scrollTo({ left: target.offsetLeft - rail.offsetLeft, behavior: 'smooth' })
    }
  }

  const handleMobileScroll = () => {
    const rail = mobileRailRef.current
    if (!rail) return
    const cardWidth = rail.clientWidth * 0.88
    if (cardWidth <= 0) return
    const nextIdx = Math.min(SPACES.length - 1, Math.max(0, Math.round(rail.scrollLeft / cardWidth)))
    if (nextIdx !== activeSpace) setActiveSpace(nextIdx)
  }

  const nextSpaceIdx = (activeSpace + 1) % SPACES.length
  const nextSpace = SPACES[nextSpaceIdx]

  return (
    <section ref={bandRef} className="bg-espresso pt-10 pb-24 text-cream md:py-20">
      <div className="container-page">
        {/* Header */}
        <div className="grid gap-3 md:gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionLabel n="04" tone="cream">
              {EXPERIENCE.eyebrow}
            </SectionLabel>
            <Reveal>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,1.2rem+4.2vw,4.8rem)] leading-[0.94] font-extrabold tracking-[-0.03em] text-cream lowercase md:mt-4 md:leading-[0.92]">
                {EXPERIENCE.title}
                <span className="block text-orange">{EXPERIENCE.titleAccent}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <p className="max-w-[430px] text-[14px] leading-[1.6] text-cream/75 md:text-[16px] md:leading-[1.75] md:text-cream/70">
              {EXPERIENCE.body}
            </p>
          </Reveal>
        </div>

        {/* Mobile Compact Interactive Showcase (< md) */}
        <div className="mt-5 md:hidden">
          {/* Location Filter Pills */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Featured café locations">
            {SPACES.map((s, idx) => {
              const isActive = idx === activeSpace
              return (
                <button
                  key={s.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectMobileSpace(idx)}
                  className={cx(
                    'inline-flex h-8 shrink-0 items-center rounded-full border px-3.5 text-[12px] font-semibold transition-colors',
                    isActive
                      ? 'border-orange bg-orange text-espresso'
                      : 'border-cream/15 bg-cream/[0.06] text-cream/80 hover:border-cream/35',
                  )}
                >
                  {s.label}
                </button>
              )
            })}
          </div>

          {/* Horizontal Snap Carousel of Featured Location Cards */}
          <div
            ref={mobileRailRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar mt-3.5 flex snap-x snap-mandatory gap-3 overflow-x-auto"
          >
            {SPACES.map((s) => (
              <article
                key={s.label}
                className="w-[88%] shrink-0 snap-start overflow-hidden rounded-[20px] border border-cream/15 bg-cream/[0.04]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={s.src}
                    alt={`Beano's ${s.label}`}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-orange px-2.5 py-1 font-display text-[10.5px] font-extrabold tracking-[0.06em] text-espresso uppercase shadow-sm">
                    {s.label}
                  </span>
                </div>

                <div className="p-3.5">
                  <p className="text-[14px] leading-snug font-semibold text-cream">{s.line}</p>
                  <Link
                    to="/locations"
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-cream/20 bg-cream/[0.06] px-3 py-1.5 text-[12px] font-semibold text-cream/90 transition-colors hover:border-orange hover:text-orange"
                  >
                    Explore Location
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Next Location Preview Card + Pagination Dots */}
          <button
            type="button"
            onClick={() => selectMobileSpace(nextSpaceIdx)}
            className="mt-3 flex w-full items-center gap-3 rounded-[16px] border border-cream/12 bg-cream/[0.04] p-2.5 text-left transition-colors hover:border-cream/25"
          >
            <img
              src={nextSpace.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="size-14 shrink-0 rounded-[11px] object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-[10px] font-bold tracking-[0.08em] text-orange uppercase">
                {nextSpace.label}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[12.5px] leading-snug text-cream/80">{nextSpace.line}</p>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1" aria-hidden="true">
                  {SPACES.map((s, i) => (
                    <span
                      key={s.label}
                      className={cx(
                        'h-1.5 rounded-full transition-all',
                        i === activeSpace ? 'w-4 bg-orange' : 'w-1.5 bg-cream/25',
                      )}
                    />
                  ))}
                </span>
                <span className="text-[11px] font-medium text-cream/65">Swipe to explore →</span>
              </div>
            </div>
          </button>

          {/* Compact Horizontal Moments Strip on Mobile */}
          <div className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto border-t border-cream/12 pt-4">
            {EXPERIENCE.moments.map((m) => (
              <div
                key={m.n}
                className="w-[220px] shrink-0 snap-start rounded-[14px] border border-cream/10 bg-cream/[0.03] p-3"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[12px] font-bold text-orange tabular-nums">{m.n}</span>
                  <h3 className="font-display text-[16px] leading-tight font-bold text-cream">{m.title}</h3>
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-cream/70">{m.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop 3-Column Grid (md and up — unchanged) */}
        <div className="mt-12 hidden gap-5 md:grid md:grid-cols-3">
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

        <div className="mt-12 hidden gap-8 border-t border-cream/15 pt-8 md:grid md:grid-cols-3">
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
                  {card.external ? (
                    <a
                      href={card.ctaTo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-bold text-orange-ink transition-colors hover:text-crimson"
                    >
                      {card.ctaLabel}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  ) : (
                    <Link
                      to={card.ctaTo}
                      className="inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-bold text-orange-ink transition-colors hover:text-crimson"
                    >
                      {card.ctaLabel}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  )}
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
    <section
      id="winter"
      className="relative w-full scroll-mt-20 bg-[#3B080E] pb-20 sm:container-page sm:bg-transparent sm:py-5 md:py-8"
    >
      {/* امتداد خلفية السيكشن لفوق عشان يملأ الفراغ تحت النافبار */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-12 h-16 bg-gradient-to-b from-[#2A0509] to-[#3B080E] sm:hidden"
        aria-hidden="true"
      />

      <div className="relative isolate overflow-hidden border-y border-[#6B1A22]/70 bg-[#3B080E] px-3.5 pt-12 pb-3 text-[#FDF6EC] shadow-hard sm:rounded-[22px] sm:border sm:p-5 md:p-7 lg:p-8">
        {/* Mobile vertical pine + string-lights background */}
        <img
          src={SEASONAL_CAMPAIGN.bgImageMobile}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover object-top lg:hidden"
        />
        {/* Desktop burgundy, gold pine needles & forest silhouette background */}
        <img
          src={SEASONAL_CAMPAIGN.bgImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 hidden size-full object-cover object-center lg:block"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#3A070D]/45 via-[#420910]/55 to-[#2A0509]/80"
          aria-hidden="true"
        />

        <div className="relative z-10 grid gap-2.5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-7">
          {/* Left / Top Editorial Block */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9A76A]/40 bg-[#5C1A1B]/80 px-2 py-0.5 text-[9px] font-bold tracking-[0.08em] text-[#F4C47C] uppercase backdrop-blur-xs sm:text-[11px]">
              <span aria-hidden="true">★</span>
              {SEASONAL_CAMPAIGN.badge}
            </span>

            <Reveal>
              <h2 className="mt-1.5 font-serif text-[clamp(1.3rem,5.2vw,3rem)] leading-[1.06] font-bold tracking-[-0.015em] text-[#FDF6EC] lg:mt-3">
                {SEASONAL_CAMPAIGN.title}
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-1 line-clamp-2 max-w-[440px] text-[11.5px] leading-[1.38] text-[#F5E6D8]/85 sm:line-clamp-none sm:text-[14px] lg:mt-2.5 lg:leading-[1.55]">
                {SEASONAL_CAMPAIGN.subtitle}
              </p>
            </Reveal>

            {/* Single Cinematic Hero Image with Overlay Label */}
            <div className="relative mt-2 overflow-hidden rounded-[12px] border border-[#F4C47C]/20 bg-[#2A0509] shadow-lg lg:mt-4">
              <img
                src={SEASONAL_CAMPAIGN.heroImage}
                alt={SEASONAL_CAMPAIGN.heroImageAlt}
                loading="lazy"
                className="aspect-[16/7] max-h-[132px] w-full object-cover sm:max-h-none lg:aspect-[16/9]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-2.5 pt-5 pb-1.5"
                aria-hidden="true"
              >
                <span className="text-[11.5px] font-semibold tracking-wide text-[#FDF6EC]">
                  Hot Chocolate Season
                </span>
              </div>
            </div>

            {/* Desktop CTA Block */}
            <div className="mt-4 hidden items-center gap-4 lg:flex">
              <Link
                to={SEASONAL_CAMPAIGN.ctaTo}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[14px] bg-[#FAF4EB] px-5 text-[14px] font-bold text-[#23140E] shadow-sm transition-colors hover:bg-white"
              >
                {SEASONAL_CAMPAIGN.ctaLabel}
                <ArrowUpRight className="size-4 text-[#E85D22]" aria-hidden />
              </Link>
              <a
                href={SEASONAL_CAMPAIGN.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#F5E6D8]/85 transition-colors hover:text-[#FDF6EC] hover:underline"
              >
                <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                View @beanoscafe on Instagram
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
          </div>

          {/* Right / Bottom Product Rail */}
          <div className="min-w-0">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#F4C47C]">Seasonal Favorites</span>
              <span className="text-[11px] font-medium text-[#F5E6D8]/75 lg:hidden">Swipe →</span>
            </div>

            {/* Compact horizontal rail keeping original ProductCard layout */}
            <div className="no-scrollbar flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-0.5 lg:grid lg:grid-cols-2 lg:gap-4 lg:overflow-visible lg:pb-0">
              {items.map((item) => (
                <div
                  key={item.slug}
                  className="w-[144px] shrink-0 snap-start sm:w-[185px] lg:w-auto [&_img]:max-h-[96px] [&_img]:w-full [&_img]:object-contain sm:[&_img]:max-h-none"
                >
                  <ProductCard item={item} />
                </div>
              ))}
            </div>

            {/* Mobile CTA + Instagram Link */}
            <div className="mt-2 flex flex-col items-center gap-1 lg:hidden">
              <Link
                to={SEASONAL_CAMPAIGN.ctaTo}
                className="flex h-9 w-full items-center justify-center gap-1.5 rounded-[11px] bg-[#FAF4EB] px-4 text-[13px] font-bold text-[#23140E] shadow-sm transition-colors hover:bg-white"
              >
                {SEASONAL_CAMPAIGN.ctaLabel}
                <ArrowUpRight className="size-4 text-[#E85D22]" aria-hidden />
              </Link>
              <a
                href={SEASONAL_CAMPAIGN.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F5E6D8]/80 transition-colors hover:text-[#FDF6EC]"
              >
                <svg className="size-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                View @beanoscafe on Instagram
                <ArrowUpRight className="size-3" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



// ---------------------------------------------------------------------------
// Find your zone

function FindYourZone() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCity, setSelectedCity] = useState<'All' | 'Cairo' | 'Alexandria' | 'Giza' | 'North Coast'>('All')
  const [selectedArea, setSelectedArea] = useState<string>(AREAS[0] ?? 'Maadi')

  const CITY_CHIPS: { id: 'All' | 'Cairo' | 'Alexandria' | 'Giza' | 'North Coast'; label: string }[] = [
    { id: 'All', label: 'All' },
    { id: 'Cairo', label: 'Cairo' },
    { id: 'Alexandria', label: 'Alexandria' },
    { id: 'Giza', label: 'Giza' },
    { id: 'North Coast', label: 'North Coast' },
  ]

  const featuredSpots = [
    {
      name: 'Zamalek',
      city: 'Cairo',
      tag: 'Zamalek',
      meta: '3.2 km · Open',
      src: placePhoto('zamalek-interior'),
    },
    {
      name: 'Maadi (Degla)',
      city: 'Cairo',
      tag: 'Maadi',
      meta: 'Open · Outdoor',
      src: placePhoto('maadi-exterior'),
    },
    {
      name: 'Grand Egyptian Museum',
      city: 'Giza',
      tag: 'GEM',
      meta: 'Landmark · Indoor',
      src: placePhoto('gem-tree'),
    },
    {
      name: 'Maadi Garden',
      city: 'Cairo',
      tag: 'Garden',
      meta: 'Open · Terrace',
      src: placePhoto('maadi-garden'),
    },
  ]

  const filteredSpots = featuredSpots.filter((spot) => {
    const matchesCity = selectedCity === 'All' || spot.city === selectedCity
    const q = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !q || spot.name.toLowerCase().includes(q) || spot.city.toLowerCase().includes(q) || spot.tag.toLowerCase().includes(q)
    return matchesCity && matchesQuery
  })

  const shownAreas = AREAS.slice(0, 7)
  const remainingCount = Math.max(0, AREAS.length - shownAreas.length)

  return (
    <section className="w-full max-w-full overflow-x-clip pt-10 pb-24 md:py-20">
      <div className="container-page min-w-0">
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="min-w-0">
            <SectionLabel n="05">{ZONE_COPY.eyebrow}</SectionLabel>

            <Reveal>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,1.4rem+3.8vw,4.6rem)] leading-[0.94] font-extrabold tracking-[-0.03em] text-espresso lowercase">
                {ZONE_COPY.title}
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-3 max-w-[460px] text-[14.5px] leading-[1.6] text-muted sm:text-[16.5px] sm:leading-[1.75]">
                {ZONE_COPY.body}
              </p>
            </Reveal>

            {/* Search input */}
            <div className="mt-5 flex w-full items-center gap-2 rounded-full border-[1.5px] border-espresso/20 bg-shell px-4 py-2.5 focus-within:border-espresso">
              <MapPin className="size-4 shrink-0 text-muted" aria-hidden />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search nearby cafés..."
                aria-label="Search nearby cafés"
                className="w-full min-w-0 bg-transparent text-[14px] text-espresso placeholder:text-muted focus:outline-none"
              />
            </div>

            {/* Quick select by city */}
            <div className="mt-4 min-w-0">
              <p className="text-[12px] font-semibold text-muted">Quick select by city</p>
              <div className="no-scrollbar mt-2 flex w-full max-w-full gap-2 overflow-x-auto pb-1">
                {CITY_CHIPS.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setSelectedCity(chip.id)}
                    className={cx(
                      'inline-flex h-9 shrink-0 items-center rounded-full border-[1.5px] px-4 text-[13px] font-bold transition-colors',
                      selectedCity === chip.id
                        ? 'border-espresso bg-orange text-espresso'
                        : 'border-espresso/15 bg-shell text-espresso/85 hover:border-espresso',
                    )}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Compact horizontal cards on mobile */}
            <div className="no-scrollbar mt-4 flex w-full max-w-full snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:hidden">
              {(filteredSpots.length > 0 ? filteredSpots : featuredSpots).map((spot) => (
                <Link
                  key={spot.name}
                  to="/locations"
                  className="w-[144px] shrink-0 snap-start overflow-hidden rounded-[16px] border-[1.5px] border-espresso/15 bg-shell transition-colors hover:border-espresso"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                    <img
                      src={spot.src}
                      alt={`Beano's ${spot.name}`}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-cream/95 px-2 py-0.5 text-[10px] font-bold text-espresso">
                      {spot.tag}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="truncate font-display text-[13px] font-extrabold text-espresso">{spot.name}</p>
                    <p className="mt-0.5 truncate text-[11px] text-muted">{spot.meta}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Quick-browse popular areas */}
            <div className="mt-4 min-w-0">
              <p className="text-[12px] font-semibold text-muted">Quick-browse popular areas</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {shownAreas.map((area) => {
                  const active = selectedArea === area
                  return (
                    <li key={area}>
                      <button
                        type="button"
                        onClick={() => setSelectedArea(area)}
                        className={cx(
                          'inline-flex h-9 items-center rounded-full border-[1.5px] px-3.5 text-[12.5px] font-semibold transition-colors',
                          active
                            ? 'border-espresso bg-espresso text-cream'
                            : 'border-espresso/15 bg-shell text-espresso hover:border-espresso',
                        )}
                      >
                        {area}
                      </button>
                    </li>
                  )
                })}
                {remainingCount > 0 && (
                  <li>
                    <Link
                      to="/locations"
                      className="inline-flex h-9 items-center rounded-full bg-orange px-3.5 text-[12.5px] font-bold text-espresso transition-colors hover:bg-butter"
                    >
                      +{remainingCount} more
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Featured banner card on mobile */}
            <div className="mt-5 overflow-hidden rounded-[20px] border-2 border-espresso bg-espresso text-cream shadow-hard md:hidden">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={placePhoto('maadi-exterior')}
                  alt="The entrance to Beano's in Maadi with the orange seal on the wall"
                  loading="lazy"
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-[20px] leading-none font-extrabold text-cream">
                    {selectedArea}
                  </p>
                  <p className="mt-1 text-[12px] text-cream/85">
                    Garden terrace &amp; cozy indoor space
                  </p>
                  <Link
                    to="/locations"
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-orange px-3.5 text-[12.5px] font-bold text-espresso transition-colors hover:bg-butter"
                  >
                    View all {AREAS.length} locations
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="mt-7 hidden md:block">
              <ActionLink to="/locations" variant="dark">
                All locations
              </ActionLink>
            </div>
          </div>

          {/* Desktop photo panel */}
          <Reveal delay={0.08} className="hidden min-w-0 md:block">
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
      <DrinkShowcase3D />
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
