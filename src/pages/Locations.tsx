import { Check, Clock, ExternalLink, MapPin, Phone, Search, X } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'

import {
  BRANCH_CARDS,
  MORE_LOCATIONS_LIST,
  placePhoto,
  SITE,
  type BranchCard,
  type LocationFeature,
} from '../data'
import { gsap, useGSAP } from '../lib/gsap'
import { cx, useDocumentTitle } from '../lib/hooks'

const FILTER_CHIPS: ('All' | LocationFeature)[] = [
  'All',
  'Outdoor Seating',
  'Work Friendly',
  'Drive-Thru',
  'All-Day Breakfast',
  'Open Now',
]

function googleEmbedUrl(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
}

export function LocationsPage() {
  useDocumentTitle('Locations')
  const [search, setSearch] = useState('')
  const [city, setCity] = useState<'All' | 'Cairo' | 'Giza' | 'Alexandria'>('All')
  const [area, setArea] = useState<string>('All')
  const [feature, setFeature] = useState<'All' | LocationFeature>('All')
  const [selectedId, setSelectedId] = useState<string>('gem')
  const [detailBranch, setDetailBranch] = useState<BranchCard | null>(null)

  const pageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Record<string, HTMLElement | null>>({})

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.loc-hero-in', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: pageRef },
  )

  const areas = useMemo(() => ['All', ...Array.from(new Set(BRANCH_CARDS.map((b) => b.area)))], [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return BRANCH_CARDS.filter((b) => {
      if (city !== 'All' && b.city !== city) return false
      if (area !== 'All' && b.area !== area) return false
      if (feature !== 'All' && !b.tags.includes(feature)) return false
      if (q && !b.name.toLowerCase().includes(q) && !b.address.toLowerCase().includes(q) && !b.area.toLowerCase().includes(q)) {
        return false
      }
      return true
    })
  }, [search, city, area, feature])

  const selectedBranch = useMemo(() => {
    return BRANCH_CARDS.find((b) => b.id === selectedId) ?? filtered[0] ?? BRANCH_CARDS[0]
  }, [selectedId, filtered])

  const selectBranch = (id: string) => {
    setSelectedId(id)
    const el = cardRefs.current[id]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  const mapQuery = `Beano's Cafe ${selectedBranch.name} ${selectedBranch.city} Egypt`

  return (
    <div ref={pageRef} className="bg-cream pb-16">
      {/* Centered Hero */}
      <section className="container-page pt-10 pb-8 text-center md:pt-14 md:pb-10">
        <h1 className="loc-hero-in font-display text-[clamp(2.4rem,1.5rem+3.8vw,4.2rem)] leading-[0.96] font-extrabold tracking-[-0.03em] text-espresso">
          Find Your Nearest Beano&apos;s
        </h1>
        <p className="loc-hero-in mx-auto mt-3 max-w-[560px] text-[15.5px] leading-relaxed text-cocoa">
          22 neighborhood cafés and landmark locations across Egypt. Stop by for coffee, food, and energetic connections.
        </p>

        {/* Filter Bar */}
        <div className="loc-hero-in mt-8 flex flex-wrap items-center justify-center gap-2.5 rounded-[16px] border-[1.5px] border-espresso/15 bg-shell p-3 shadow-xs">
          <div className="relative min-w-[220px] flex-1 lg:max-w-[260px]">
            <label htmlFor="loc-search" className="sr-only">
              Search neighborhood, street, or mall
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              id="loc-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search neighborhood, street, or mall..."
              className="field h-10 min-h-10 rounded-[10px] border-[1.5px] border-espresso/15 bg-white pr-9 pl-9 text-[13px] [&::-webkit-search-cancel-button]:hidden"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear location search"
                className="absolute top-1/2 right-1 grid size-8 -translate-y-1/2 place-items-center rounded-[8px] text-muted hover:text-espresso"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by city"
            value={city}
            onChange={(e) => setCity(e.target.value as 'All' | 'Cairo' | 'Giza' | 'Alexandria')}
            className="h-10 rounded-[10px] border-[1.5px] border-espresso/15 bg-white px-3 text-[13px] font-semibold text-espresso focus:border-espresso"
          >
            <option value="All">All Cities (Cairo, Giza, Alex)</option>
            <option value="Cairo">Cairo</option>
            <option value="Giza">Giza</option>
            <option value="Alexandria">Alexandria</option>
          </select>

          <select
            aria-label="Filter by area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="h-10 rounded-[10px] border-[1.5px] border-espresso/15 bg-white px-3 text-[13px] font-semibold text-espresso focus:border-espresso"
          >
            {areas.map((a) => (
              <option key={a} value={a}>
                {a === 'All' ? 'Areas: All Areas' : a}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by amenities">
            {FILTER_CHIPS.map((chip) => {
              const active = feature === chip
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setFeature(chip)}
                  aria-pressed={active}
                  className={cx(
                    'inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-semibold transition-colors',
                    active
                      ? 'border-orange-deep bg-orange text-cream shadow-xs'
                      : 'border-espresso/15 bg-white text-espresso/80 hover:border-espresso/40',
                  )}
                >
                  {active && <Check className="size-3.5" aria-hidden />}
                  {chip}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Split Real Google Maps + Branch Cards */}
      <section className="container-page">
        <div className="grid gap-6 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
          {/* Left: Real Embedded Google Maps */}
          <div className="relative flex h-[480px] flex-col overflow-hidden rounded-[20px] border-[1.5px] border-espresso/20 bg-shell shadow-xs lg:sticky lg:top-24 lg:h-[calc(100vh-120px)] lg:min-h-[640px]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-espresso/12 bg-white px-4 py-2.5">
              <div className="flex items-center gap-2 text-[13px] font-bold text-espresso">
                <MapPin className="size-4 text-orange-ink" aria-hidden />
                <span>{selectedBranch.name}</span>
              </div>
              <a
                href={selectedBranch.maps}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-orange-ink hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </div>

            <iframe
              title={`Google Maps location for Beano's ${selectedBranch.name}`}
              src={googleEmbedUrl(mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 border-0"
              allowFullScreen
            />

            {/* Quick Branch Pin Switcher Bar */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-espresso/12 bg-white px-3 py-2">
              {filtered.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => selectBranch(b.id)}
                  className={cx(
                    'shrink-0 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-colors',
                    selectedId === b.id
                      ? 'border-espresso bg-espresso text-cream'
                      : 'border-espresso/15 bg-shell text-espresso/80 hover:border-espresso/40',
                  )}
                >
                  {b.area}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Branch Cards */}
          <div className="flex flex-col gap-4">
            {filtered.length === 0 ? (
              <div className="rounded-[18px] border-2 border-dashed border-line-strong bg-shell p-10 text-center">
                <p className="font-display text-[24px] font-extrabold text-espresso">No branches match those filters.</p>
                <p className="mt-2 text-[14px] text-muted">Try clearing a filter or searching another Cairo, Giza, or Alexandria neighborhood.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setCity('All')
                    setArea('All')
                    setFeature('All')
                  }}
                  className="btn btn-primary btn-sm mt-5"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filtered.map((b) => {
                const isSelected = selectedId === b.id
                return (
                  <article
                    key={b.id}
                    ref={(el) => {
                      cardRefs.current[b.id] = el
                    }}
                    onClick={() => setSelectedId(b.id)}
                    className={cx(
                      'group cursor-pointer overflow-hidden rounded-[18px] border-[1.5px] bg-shell p-4 transition-all duration-200 sm:p-5',
                      isSelected
                        ? 'border-orange-deep shadow-[0_12px_28px_-14px_rgba(243,106,34,0.35)] ring-1 ring-orange'
                        : 'border-espresso/15 hover:border-espresso/40',
                    )}
                  >
                    <div className={cx('grid gap-4', b.featured ? 'sm:grid-cols-[210px_1fr]' : 'sm:grid-cols-[175px_1fr]')}>
                      <div className="overflow-hidden rounded-[12px] border border-espresso/10">
                        <img
                          src={placePhoto(b.photo)}
                          alt={`Beano's ${b.name}`}
                          loading="lazy"
                          className="h-full min-h-[145px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="flex flex-col">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h2 className="font-display text-[20px] leading-tight font-extrabold text-espresso sm:text-[22px]">{b.name}</h2>
                          <div className="flex flex-wrap gap-1.5">
                            <span className="inline-flex items-center rounded-full bg-[#e3f2e6] px-2.5 py-0.5 text-[11px] font-bold text-[#1f5c2e]">
                              Open Now
                            </span>
                            {b.featured && (
                              <span className="inline-flex items-center rounded-full bg-peach px-2.5 py-0.5 text-[11px] font-bold text-orange-ink">
                                Featured Landmark
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-2.5 space-y-1 text-[13px] text-cocoa">
                          <p className="flex items-start gap-2">
                            <MapPin className="mt-0.5 size-3.5 shrink-0 text-orange-ink" aria-hidden />
                            <span>{b.address}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Clock className="size-3.5 shrink-0 text-orange-ink" aria-hidden />
                            <span>Hours: {b.hours}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone className="size-3.5 shrink-0 text-orange-ink" aria-hidden />
                            <span>Phone: {b.phone}</span>
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] font-semibold text-espresso/85">
                          {b.features.map((feat) => (
                            <span key={feat} className="inline-flex items-center gap-1">
                              <Check className="size-3.5 text-[#1f5c2e]" aria-hidden />
                              {feat}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2.5">
                          <a
                            href={b.maps}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-orange px-3.5 text-[12.5px] font-bold text-cream transition-colors hover:bg-orange-deep"
                          >
                            Get Directions
                            <ExternalLink className="size-3.5" aria-hidden />
                          </a>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              setDetailBranch(b)
                            }}
                            className="inline-flex h-9 items-center rounded-[8px] border-[1.5px] border-espresso/20 bg-white px-3.5 text-[12.5px] font-semibold text-espresso transition-colors hover:border-espresso"
                          >
                            View {b.featured ? 'Branch ' : ''}Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })
            )}

            {/* More Locations Across Egypt Directory */}
            <div className="mt-2 rounded-[18px] border-[1.5px] border-espresso/15 bg-shell p-5 sm:p-6">
              <h3 className="font-display text-[19px] font-extrabold text-espresso">More Locations Across Egypt</h3>
              <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[13.5px] text-cocoa sm:grid-cols-2">
                {MORE_LOCATIONS_LIST.map((loc) => (
                  <li key={loc} className="flex items-center gap-2">
                    <span className="inline-block size-1.5 rounded-full bg-orange-ink" aria-hidden />
                    {loc}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] text-muted">{SITE.hoursNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Detail Modal (bottom sheet on mobile, centered dialog on desktop) */}
      {detailBranch && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="branch-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setDetailBranch(null)}
        >
          <div
            className="w-full max-w-[540px] overflow-hidden rounded-t-[24px] border-2 border-espresso bg-cream shadow-hard sm:rounded-[22px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 w-full">
              <img src={placePhoto(detailBranch.photo)} alt={detailBranch.name} className="size-full object-cover" />
              <button
                type="button"
                onClick={() => setDetailBranch(null)}
                aria-label="Close branch details"
                className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-espresso text-cream hover:bg-crimson"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="p-6">
              <p className="label text-orange-ink">{detailBranch.city} · {detailBranch.area}</p>
              <h2 id="branch-modal-title" className="mt-1 font-display text-[26px] font-extrabold text-espresso">
                {detailBranch.name}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-cocoa">{detailBranch.blurb}</p>

              <div className="mt-4 space-y-1.5 rounded-[12px] border border-espresso/15 bg-shell p-4 text-[13.5px] text-espresso">
                <p><strong>Address:</strong> {detailBranch.address}</p>
                <p><strong>Hours:</strong> {detailBranch.hours}</p>
                <p><strong>Phone:</strong> {detailBranch.phone}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href={detailBranch.maps} target="_blank" rel="noreferrer" className="btn btn-primary btn-md">
                  Open in Google Maps
                  <ExternalLink className="size-4" aria-hidden />
                </a>
                <button type="button" onClick={() => setDetailBranch(null)} className="btn btn-outline btn-md">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
