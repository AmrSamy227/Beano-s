import { ArrowUpRight, ChevronLeft, ChevronRight, Flame, LayoutGrid, Leaf, List, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'

import { ProductCard } from '../components/ProductCard'
import {
  CATEGORIES,
  categoryById,
  countByCategory,
  itemsInCategory,
  MENU,
  SITE,
  type CategoryId,
} from '../data'
import { gsap, useGSAP } from '../lib/gsap'
import { cx, useDocumentTitle } from '../lib/hooks'

const KNOWN_CATS = new Set<string>(CATEGORIES.map((c) => c.id))
const ITEMS_PER_PAGE = 12

function getCategoryCollage(cat: 'all' | CategoryId): { src: string; alt: string } {
  switch (cat) {
    case 'salads-bowls':
      return { src: '/images/menu-collages/salads-bowls.png', alt: 'Beano’s Freshest Bowl, Avocado Pomegranate Salad and Chicken Satay Bowl' }
    case 'matcha':
      return { src: '/images/menu-collages/matcha.png', alt: 'Beano’s Whisked Fresh Iced Strawberry Matcha and Cold Foam Matcha' }
    case 'sandwiches':
    case 'iced-coffee':
      return { src: '/images/menu-collages/sandwiches.png', alt: 'Beano’s Iced Americano, Spicy Tuna Avocado and Hot Honey Halloumi sandwiches' }
    case 'desserts':
    case 'bakes-cakes':
    case 'cookies':
    case 'bars':
    case 'chocolate-bars':
    case 'chips-nuts':
      return { src: '/images/menu-collages/desserts-bakes.png', alt: 'Beano’s Sweet Treats: Triple Layer Cheesecake, Honey Cake and Chocolate Chip Cookie' }
    case 'iced-beverages':
    case 'mojitos':
    case 'protein-shakes':
    case 'soft-drinks':
      return { src: '/images/menu-collages/smoothies-drinks.png', alt: 'Beano’s Freshly Blended Pink Pitaya and Blue Spirulina smoothies' }
    default:
      return { src: '/images/menu-collages/breakfast-coffee.png', alt: 'Beano’s Enjoy the Taste: Pistachio Latte, Poached Eggs with Smoked Salmon and Croissant' }
  }
}

export function MenuPage() {
  useDocumentTitle('Menu')
  const [params, setParams] = useSearchParams()
  const raw = params.get('cat') ?? 'all'
  const cat: 'all' | CategoryId = KNOWN_CATS.has(raw) ? (raw as CategoryId) : 'all'
  const [query, setQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const pageRef = useRef<HTMLDivElement>(null)
  const tabsTrackRef = useRef<HTMLDivElement>(null)
  const gridTopRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPage(1)
  }, [cat, query])

  const setCat = (id: 'all' | CategoryId) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('cat')
    else next.set('cat', id)
    setParams(next, { replace: true })
  }

  const scrollTabs = (dir: number) => {
    tabsTrackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.menu-hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: pageRef },
  )

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        '.menu-hero-collage',
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' },
      )
    },
    { dependencies: [cat], scope: pageRef },
  )

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = cat === 'all' ? MENU : itemsInCategory(cat)
    if (!q) return base
    return base.filter((item) => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q))
  }, [cat, query])

  const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE))
  const safePage = Math.min(page, totalPages)
  const pagedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return items.slice(start, start + ITEMS_PER_PAGE)
  }, [items, safePage])

  const goToPage = (p: number) => {
    const clamped = Math.max(1, Math.min(totalPages, p))
    setPage(clamped)
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const pageNumbers = useMemo(() => {
    const pages: (number | 'dots')[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (safePage > 3) pages.push('dots')
      for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++) pages.push(i)
      if (safePage < totalPages - 2) pages.push('dots')
      pages.push(totalPages)
    }
    return pages
  }, [totalPages, safePage])

  const activeCat = cat === 'all' ? null : categoryById(cat)
  const collage = getCategoryCollage(cat)

  return (
    <div ref={pageRef} className="bg-cream">
      {/* Editorial Brand Menu Hero with Textured Wave Background & Category Collage */}
      <section className="relative isolate overflow-hidden border-b-[1.5px] border-espresso/12 pt-8 pb-10 md:pt-12 md:pb-14">
        <img
          src="/images/brand/menu-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div className="container-page grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="menu-hero-stagger inline-flex -rotate-1 items-center gap-2 rounded-[4px] border border-crimson/20 bg-[#efe2cf] px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] text-crimson uppercase shadow-xs">
              <span>★</span> THE MENU
            </div>

            <p className="menu-hero-stagger mt-4 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.2rem)] font-bold italic tracking-[-0.02em] text-crimson">
              Enjoy the Taste
            </p>
            <h1 className="menu-hero-stagger mt-1 font-display text-[clamp(2.8rem,1.5rem+4.8vw,5rem)] leading-[0.88] font-extrabold tracking-[-0.035em] text-crimson lowercase">
              {activeCat ? (
                <>
                  {activeCat.short.replace(' 🔥', '')}
                  <span className="block text-espresso">favourites.</span>
                </>
              ) : (
                <>
                  find your
                  <span className="block text-espresso">favourite.</span>
                </>
              )}
            </h1>

            <p className="menu-hero-stagger mt-4 max-w-[460px] text-[15.5px] leading-[1.7] text-cocoa">
              {activeCat
                ? activeCat.pdfNote ?? activeCat.blurb
                : 'From the first flat white to the last slice of cake. The full Beano’s menu with every price on the card, including the Winter Edit.'}
            </p>

            <div className="menu-hero-stagger mt-5 flex flex-wrap items-center gap-4 text-[12px] font-semibold text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block size-2.5 rounded-full bg-crimson" /> New
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="size-3.5 text-orange-ink" /> Spicy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="size-3.5 text-[#2d6a2e]" /> Vegan / Veg
              </span>
              <span className="text-espresso/40">|</span>
              <span>{items.length} items</span>
            </div>
          </div>

          {/* Right: Dynamic Category Collage PNG (blended cleanly into cream) */}
          <div className="flex items-center justify-center">
            <img
              key={collage.src}
              src={collage.src}
              alt={collage.alt}
              className="menu-hero-collage cutout max-h-[340px] w-full max-w-[540px] object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* Sticky Single-Row Carousel Filter Tabs & Search */}
      <section className="container-page pb-12">
        <div className="sticky top-[72px] z-30 -mx-1 border-b-[1.5px] border-espresso/12 bg-cream/95 px-1 py-3 backdrop-blur-sm md:top-20">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Horizontal Tab Carousel with Left/Right Arrows */}
            <div className="relative flex min-w-0 flex-1 items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTabs(-1)}
                aria-label="Scroll categories left"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-espresso/20 bg-white text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
              >
                <ChevronLeft className="size-4" aria-hidden />
              </button>

              <div
                ref={tabsTrackRef}
                role="group"
                aria-label="Filter by category"
                className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto scroll-smooth py-0.5"
              >
                <button
                  type="button"
                  onClick={() => setCat('all')}
                  aria-pressed={cat === 'all'}
                  className={cx(
                    'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] px-4 text-[13px] font-semibold whitespace-nowrap transition-colors',
                    cat === 'all'
                      ? 'border-crimson bg-crimson text-cream'
                      : 'border-espresso/15 bg-white text-espresso/85 hover:border-crimson/50 hover:text-crimson',
                  )}
                >
                  All Menu
                  <span className={cx('text-[11px] font-bold tabular-nums', cat === 'all' ? 'text-cream/80' : 'text-muted')}>{MENU.length}</span>
                </button>

                {CATEGORIES.map((c) => {
                  const count = countByCategory(c.id)
                  const active = cat === c.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCat(c.id)}
                      aria-pressed={active}
                      className={cx(
                        'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors',
                        active
                          ? 'border-orange-deep bg-peach text-espresso ring-1 ring-orange'
                          : 'border-espresso/15 bg-white text-espresso/85 hover:border-espresso/40 hover:bg-shell',
                      )}
                    >
                      {c.short}
                      <span className={cx('text-[11px] font-bold tabular-nums', active ? 'text-orange-ink' : 'text-muted')}>{count}</span>
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollTabs(1)}
                aria-label="Scroll categories right"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-espresso/20 bg-white text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
              >
                <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full shrink-0 lg:w-[260px]">
              <label htmlFor="menu-search" className="sr-only">
                Search the menu
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the menu..."
                className="field h-10 min-h-10 rounded-full pr-10 pl-10 text-[13.5px] [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-1 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-peach hover:text-espresso"
                >
                  <X className="size-3.5" aria-hidden />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Header + View Mode Toggle (2-Col Grid / Side-Image List) */}
        <div ref={gridTopRef} className="mt-6 flex scroll-mt-36 flex-wrap items-end justify-between gap-3 border-b-2 border-crimson/20 pb-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-[clamp(1.35rem,1.1rem+1.2vw,2rem)] font-extrabold tracking-[-0.02em] text-crimson uppercase">
              <span className="inline-block size-2 rounded-full bg-crimson" aria-hidden />
              {activeCat ? activeCat.pdfSection ?? activeCat.name : 'THE FULL MENU'}
            </h2>
            {activeCat && <p className="mt-1 text-[13.5px] text-cocoa">{activeCat.pdfNote ?? activeCat.blurb}</p>}
          </div>

          <div className="flex items-center gap-3">
            <p className="text-[12.5px] font-semibold text-muted tabular-nums" role="status">
              {items.length} {items.length === 1 ? 'item' : 'items'}
              {query.trim() && ` for “${query.trim()}”`}
            </p>

            <div className="inline-flex rounded-full border border-espresso/15 bg-white p-0.5 shadow-2xs" role="group" aria-label="Menu layout view">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="2-column grid view"
                className={cx(
                  'inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-bold transition-colors',
                  viewMode === 'grid' ? 'bg-crimson text-cream' : 'text-espresso/75 hover:text-espresso',
                )}
              >
                <LayoutGrid className="size-3.5" aria-hidden />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                aria-label="List view"
                className={cx(
                  'inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-bold transition-colors',
                  viewMode === 'list' ? 'bg-crimson text-cream' : 'text-espresso/75 hover:text-espresso',
                )}
              >
                <List className="size-3.5" aria-hidden />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Grid (mobile/tablet) or Side-Image List */}
        {pagedItems.length > 0 ? (
          <>
            <div
              className={cx(
                'mt-5 grid',
                viewMode === 'grid'
                  ? 'grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4'
                  : 'grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4',
              )}
            >
              {pagedItems.map((item) => (
                <ProductCard key={item.slug} item={item} variant={viewMode} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav aria-label="Menu pagination" className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-espresso/12 pt-6 sm:flex-row">
                <p className="text-[13px] font-semibold text-muted tabular-nums">
                  Showing {(safePage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safePage * ITEMS_PER_PAGE, items.length)} of {items.length} items
                </p>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    aria-label="Previous page"
                    className="inline-flex h-10 items-center gap-1 rounded-full border border-espresso/20 bg-white px-3.5 text-[13px] font-semibold text-espresso transition-colors hover:border-espresso disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="size-4" aria-hidden />
                    Prev
                  </button>

                  {pageNumbers.map((p, idx) =>
                    p === 'dots' ? (
                      <span key={`dots-${idx}`} className="px-1.5 text-[13px] font-bold text-muted">
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        type="button"
                        onClick={() => goToPage(p)}
                        aria-current={p === safePage ? 'page' : undefined}
                        className={cx(
                          'grid size-10 place-items-center rounded-full border text-[13px] font-bold tabular-nums transition-colors',
                          p === safePage
                            ? 'border-crimson bg-crimson text-cream shadow-xs'
                            : 'border-espresso/15 bg-white text-espresso hover:border-espresso',
                        )}
                      >
                        {p}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    aria-label="Next page"
                    className="inline-flex h-10 items-center gap-1 rounded-full border border-espresso/20 bg-white px-3.5 text-[13px] font-semibold text-espresso transition-colors hover:border-espresso disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="size-4" aria-hidden />
                  </button>
                </div>
              </nav>
            )}
          </>
        ) : (
          <div className="mt-7 flex flex-col items-center rounded-card border-2 border-dashed border-line-strong bg-shell px-6 py-14 text-center">
            <p className="font-display text-[28px] leading-tight font-extrabold text-espresso lowercase">Nothing on the menu for that.</p>
            <p className="mt-2 max-w-[380px] text-[15px] text-muted">Try a different word, or browse all categories instead.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCat('all')
              }}
              className="btn btn-dark btn-md mt-6"
            >
              Show the full menu
            </button>
          </div>
        )}

        {/* Hungry Now? Delivery Banner (scooter breaks out of container) */}
        <div className="relative mt-16 flex flex-col gap-5 rounded-[22px] border border-espresso/12 bg-shell/95 px-6 py-5 shadow-sm md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-5">
            <img
              src="/images/brand/vespa-scooter.png"
              alt="Beano's delivery scooter"
              loading="lazy"
              className="-my-12 -ml-4 hidden w-36 shrink-0 object-contain drop-shadow-xl sm:block md:w-44"
            />
            <div>
              <p className="font-display text-[23px] leading-tight font-extrabold text-espresso lowercase sm:text-[26px]">
                hungry now? get it delivered.
              </p>
              <p className="mt-1 text-[13px] text-muted">{SITE.menuNote}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE.talabat}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-orange px-5 text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-orange-deep"
            >
              Order on Talabat
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a
              href={SITE.elmenus}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-espresso/15 bg-cream px-5 text-[13.5px] font-bold text-espresso shadow-xs transition-colors hover:border-espresso"
            >
              Order on Elmenus
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        {/* Brand Crimson "Your everyday spot" Banner (compact height, collage items pop outside) */}
        <div className="relative mt-10 rounded-[24px] bg-crimson px-6 py-5 text-cream shadow-md md:px-8 md:py-6">
          <div className="grid items-center gap-5 lg:grid-cols-[auto_1fr_auto]">
            <img
              src="/images/brand/bauhaus-cup.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="mx-auto w-24 shrink-0 object-contain sm:w-28 lg:mx-0"
            />

            <div>
              <h2 className="font-display text-[clamp(1.65rem,1.3rem+1.6vw,2.35rem)] leading-[1.02] font-extrabold tracking-[-0.02em] text-cream">
                Your everyday spot
              </h2>
              <p className="mt-1.5 text-[13px] leading-snug text-cream/90">
                Find Beano&apos;s at: Downtown • New Cairo • Maadi • Zamalek • Dokki • Sheikh Zayed • Alexandria • Madinaty
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  to="/locations"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-cream px-4 text-[12.5px] font-bold text-espresso shadow-xs transition-transform hover:-translate-y-0.5"
                >
                  Find a cafe
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-cream px-4 text-[12.5px] font-bold text-espresso shadow-xs transition-transform hover:-translate-y-0.5"
                >
                  See full menu
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </button>
                <a
                  href={SITE.talabat}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-cream px-4 text-[12.5px] font-bold text-espresso shadow-xs transition-transform hover:-translate-y-0.5"
                >
                  Order delivery
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </div>
            </div>

            <img
              src="/images/brand/spot-collage.png"
              alt="Beano's cup, croissant, pastry, coffee bag, and Your Everyday Spot badges"
              loading="lazy"
              className="-my-10 -mr-4 hidden w-64 shrink-0 object-contain drop-shadow-xl lg:block xl:w-72"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
