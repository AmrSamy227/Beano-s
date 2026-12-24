import { ArrowUpRight, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router'

import { Reveal } from '../components/Motion'
import { GEM, placePhoto, SITE, STORY } from '../data'
import { gsap, useGSAP } from '../lib/gsap'
import { useDocumentTitle } from '../lib/hooks'

const STORY_SPACES = [
  { photo: 'zamalek-interior', title: 'Zamalek', address: 'Mohamed Mahmoud St., Cairo' },
  { photo: 'maadi-exterior', title: 'Maadi', address: 'Degla 210 St., Cairo' },
  { photo: 'maadi-garden', title: 'Sheikh Zayed', address: 'Zayed 2000, 6th of October' },
  { photo: 'gem-interior', title: 'New Cairo', address: '90 St. / District 5' },
]

function StoryHero() {
  return (
    <section className="relative isolate overflow-hidden border-b-[1.5px] border-espresso/12 bg-cream">
      {/* Mobile/Tablet vertical background with bottom crimson Bauhaus strip + cream doodles */}
      <img
        src="/images/brand/story-hero-bg-mobile.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 size-full object-cover object-bottom lg:hidden"
      />
      {/* Desktop background with left crimson Bauhaus strip + cream doodles */}
      <img
        src="/images/brand/story-hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 hidden size-full object-cover object-left lg:block"
      />

      <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pl-[max(clamp(18px,5vw,72px),26%)]">
        <div className="max-w-[460px]">
          <span className="story-hero-in inline-flex items-center gap-1.5 rounded-full bg-orange px-3.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-white uppercase shadow-xs">
            ★ {STORY.eyebrow}
          </span>

          <h1 className="story-hero-in mt-5 font-display text-[clamp(2.5rem,1.4rem+4vw,4.2rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-espresso lowercase">
            the place that grows
            <span className="block text-crimson italic">with you.</span>
          </h1>

          <p className="story-hero-in mt-5 text-[15.5px] leading-[1.7] text-cocoa">{STORY.lead}</p>

          <div className="story-hero-in mt-7 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-crimson px-6 text-[13.5px] font-bold text-cream shadow-sm transition-colors hover:bg-crimson-deep"
            >
              Explore the menu
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link
              to="/locations"
              className="inline-flex h-11 items-center rounded-full border border-espresso/25 bg-cream px-6 text-[13.5px] font-bold text-espresso transition-colors hover:border-espresso"
            >
              Our branches
            </Link>
          </div>
        </div>

        {/* Right Multi-Photo Bento Collage Card (matching screenshot) */}
        <div className="story-hero-in relative mx-auto w-full max-w-[460px]">
          <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-[22px] border-2 border-espresso bg-espresso p-1.5 shadow-hard">
            <div className="row-span-2 overflow-hidden rounded-l-[16px]">
              <img src={placePhoto('gem-tree')} alt="Beano's brass banyan tree" className="h-full min-h-[280px] w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-tr-[16px]">
              <img src={placePhoto('gem-interior')} alt="Beano's warm interior" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-br-[16px]">
              <img src={placePhoto('zamalek-interior')} alt="Beano's Zamalek" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>

          <div className="absolute -bottom-3 left-5 inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-cream px-3.5 py-1.5 text-[12px] font-bold text-espresso shadow-sm">
            <MapPin className="size-3.5 text-crimson" aria-hidden />
            Zamalek, Cairo
          </div>

          <div className="absolute -right-3 -bottom-4 grid size-20 -rotate-6 place-items-center rounded-full bg-orange p-2 text-center text-white shadow-md">
            <span className="font-display text-[10px] leading-[1.1] font-extrabold uppercase">YOUR EVERYDAY SPOT</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Values() {
  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-page">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange px-3.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-white uppercase">
          ★ SPREAD THE ENTHUSIASM
        </span>
        <h2 className="mt-4 max-w-[700px] font-display text-[clamp(2.2rem,1.4rem+3.8vw,3.8rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
          energetic connections, <span className="block text-orange-ink">every day.</span>
        </h2>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {STORY.values.map((v, i) => (
            <Reveal key={v.n} delay={i * 0.06}>
              <article className="flex h-full flex-col rounded-[18px] border-[1.5px] border-espresso bg-shell p-6 shadow-[4px_4px_0_0_#9e1b32]">
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-orange font-display text-[12px] font-extrabold text-white tabular-nums">
                  {v.n}
                </span>
                <h3 className="mt-4 font-display text-[22px] leading-tight font-extrabold text-espresso">{v.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-cocoa">{v.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function GemSection() {
  return (
    <section className="relative isolate overflow-hidden py-16 text-cream md:py-20">
      <img
        src="/images/brand/story-gem-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 size-full object-cover"
      />

      <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="grid grid-cols-2 gap-4">
          <div className="row-span-2 overflow-hidden rounded-[18px] border border-cream/20 shadow-lg">
            <img src={placePhoto(GEM.photos[0])} alt="The brass banyan tree at Beano's GEM" loading="lazy" className="h-full min-h-[340px] w-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-[18px] border border-cream/20 shadow-lg">
            <img src={placePhoto(GEM.photos[1])} alt="The dining room at Beano's GEM with alabaster lights" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-[18px] border border-cream/20 shadow-lg">
            <img src={placePhoto(GEM.photos[2])} alt="Aswan granite and brass details at Beano's GEM" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-butter px-3.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-espresso uppercase">
            ★ {GEM.eyebrow}
          </span>
          <Reveal>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,1.4rem+3.2vw,3.6rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-cream lowercase">
              beano&apos;s at the
              <span className="block text-butter">grand egyptian museum.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.75] text-cream/85">{GEM.body}</p>
          </Reveal>
          <div className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {GEM.bullets.map((b) => (
              <div key={b.title} className="border-t border-cream/20 pt-3">
                <p className="font-display text-[17px] leading-tight font-bold text-butter">{b.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-cream/75">{b.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13.5px] leading-relaxed text-cream/85">
            <span className="font-bold text-butter">Hours</span> · {GEM.note}
          </p>
          <div className="mt-7">
            <Link
              to="/locations"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-butter px-6 text-[13.5px] font-extrabold text-espresso shadow-sm transition-colors hover:bg-cream"
            >
              Plan your visit
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="container-page py-14 md:py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange px-3.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-white uppercase">
            ★ BEANO&apos;S IN CAIRO, GIZA &amp; ALEXANDRIA
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,1.4rem+3.8vw,3.8rem)] leading-[0.94] font-extrabold tracking-[-0.028em] text-espresso lowercase">
            come see for <span className="text-orange-ink">yourself.</span>
          </h2>
        </div>
        <p className="max-w-[360px] text-[14.5px] leading-relaxed text-muted">
          Every Beano&apos;s has its own character. Same warmth, same orange heart, a different corner of Egypt.
        </p>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STORY_SPACES.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.05}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border-[1.5px] border-espresso/15 bg-shell p-3 transition-colors hover:border-espresso">
              <div className="overflow-hidden rounded-[12px]">
                <img
                  src={placePhoto(g.photo)}
                  alt={`Beano's ${g.title}`}
                  loading="lazy"
                  className="aspect-[4/4.5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col pt-3">
                <h3 className="font-display text-[19px] font-extrabold text-espresso">{g.title}</h3>
                <p className="mt-0.5 text-[13px] text-muted">{g.address}</p>
                <Link
                  to="/locations"
                  className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-bold text-orange-ink hover:underline"
                >
                  View cafe
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ReadyToVisitBand() {
  return (
    <section className="container-page pb-16">
      <div className="relative overflow-hidden rounded-[26px] border-2 border-espresso bg-orange px-6 py-12 text-center text-white shadow-hard md:px-12 md:py-14">
        <p className="text-[11px] font-extrabold tracking-[0.16em] text-white/85 uppercase">READY TO VISIT US?</p>
        <h2 className="mx-auto mt-3 font-display text-[clamp(2.3rem,1.4rem+4vw,4.2rem)] leading-[0.94] font-extrabold tracking-[-0.03em] lowercase">
          your table is waiting.
        </h2>
        <p className="mx-auto mt-3 max-w-[460px] text-[15px] text-white/90">
          Find Beano&apos;s on your journey or order directly to your door.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/locations"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-cream px-6 text-[13.5px] font-extrabold text-espresso shadow-xs transition-transform hover:-translate-y-0.5"
          >
            Find a cafe
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
          <Link
            to="/menu"
            className="inline-flex h-11 items-center rounded-full border border-white/50 bg-white/15 px-6 text-[13.5px] font-bold text-white transition-colors hover:bg-white/25"
          >
            See the menu
          </Link>
          <a
            href={SITE.talabat}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center rounded-full border border-white/50 bg-white/15 px-6 text-[13.5px] font-bold text-white transition-colors hover:bg-white/25"
          >
            Order delivery
          </a>
        </div>
      </div>
    </section>
  )
}

export function StoryPage() {
  useDocumentTitle('Our Story')
  const pageRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.story-hero-in', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: pageRef },
  )

  return (
    <div ref={pageRef} className="bg-cream">
      <StoryHero />
      <Values />
      <GemSection />
      <Gallery />
      <ReadyToVisitBand />
    </div>
  )
}
