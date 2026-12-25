import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { SITE } from '../data'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { cx } from '../lib/hooks'

interface ShowcaseDrink {
  slug: string
  name: string
  badge: string
  category: string
  ghostWord: string
  bg: string
  glow: string
  price: string
  description: string
  video: string
  poster: string
  menuCat: string
}

const SHOWCASE_DRINKS: ShowcaseDrink[] = [
  {
    slug: 'iced-latte',
    name: 'Iced Latte',
    badge: 'ESPRESSO BAR',
    category: 'Iced Coffee',
    ghostWord: 'LATTE',
    bg: '#4E3424',
    glow: 'rgba(232, 194, 148, 0.25)',
    price: '125 EGP',
    description: 'Double-shot 100% Arabica espresso poured over crystal ice and cold milk for a clean, balanced daily pour.',
    video: '/images/showcase/iced-latte.webm',
    poster: '/images/showcase/iced-latte.png',
    menuCat: 'iced-coffee',
  },
  {
    slug: 'iced-spanish-latte',
    name: 'Iced Spanish Latte',
    badge: 'BEST SELLER',
    category: 'Iced Coffee',
    ghostWord: 'SPANISH',
    bg: '#2D1813',
    glow: 'rgba(218, 152, 108, 0.25)',
    price: '170 EGP',
    description: 'Velvety espresso folded into sweet condensed milk and chilled whole milk over ice.',
    video: '/images/showcase/iced-spanish-latte-keyed.webm',
    poster: '/images/showcase/iced-spanish-latte.png',
    menuCat: 'iced-coffee',
  },
  {
    slug: 'iced-matcha-latte',
    name: 'Iced Matcha',
    badge: 'MATCHA BAR',
    category: 'Matcha',
    ghostWord: 'MATCHA',
    bg: '#2A422E',
    glow: 'rgba(176, 214, 148, 0.28)',
    price: '180 EGP',
    description: 'Ceremonial Japanese matcha whisked with honey and layered over cold milk and ice.',
    video: '/images/showcase/iced-matcha.webm',
    poster: '/images/showcase/iced-matcha.png',
    menuCat: 'matcha',
  },
  {
    slug: 'iced-orange-velvet-cold-foam',
    name: 'Iced Orange Velvet',
    badge: 'COLD FOAM',
    category: 'Iced Coffee',
    ghostWord: 'VELVET',
    bg: '#B8431B',
    glow: 'rgba(255, 198, 128, 0.28)',
    price: '195 EGP',
    description: 'Bright citrus zest layered with rich espresso and velvety orange cold foam over ice.',
    video: '/images/showcase/orange-velvet-cold-foam-keyed.webm',
    poster: '/images/showcase/orange-velvet-cold-foam.png',
    menuCat: 'iced-coffee',
  },
  {
    slug: 'blueberry-mojito',
    name: 'Blueberry Mojito',
    badge: 'REFRESHERS',
    category: 'Mojitos',
    ghostWord: 'MOJITO',
    bg: '#4A142B',
    glow: 'rgba(236, 128, 168, 0.25)',
    price: '155 EGP',
    description: 'Crisp sparkling soda muddled with sweet blueberries, fresh garden mint, and zesty lime.',
    video: '/images/showcase/iced-berry-mojito.webm',
    poster: '/images/showcase/sparkling-berry.png',
    menuCat: 'mojitos',
  },
]

const CORNER_TILE_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" fill="none"><rect width="96" height="96" stroke="#FAF4E8" stroke-opacity="0.35" stroke-width="1"/><circle cx="48" cy="48" r="34" stroke="#FAF4E8" stroke-opacity="0.35" stroke-width="1"/><path d="M48 14 C56 32 64 40 82 48 C64 56 56 64 48 82 C40 64 32 56 14 48 C32 40 40 32 48 14 Z" stroke="#FAF4E8" stroke-opacity="0.4" stroke-width="1"/><circle cx="48" cy="48" r="8" stroke="#FAF4E8" stroke-opacity="0.4" stroke-width="1"/></svg>`,
)

export function DrinkShowcase3D() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const total = SHOWCASE_DRINKS.length
  const current = SHOWCASE_DRINKS[activeIdx]

  const mobileGhostFontSize =
    current.ghostWord.length >= 7
      ? 'clamp(3.9rem, 19vw, 6.2rem)'
      : current.ghostWord.length === 6
        ? 'clamp(4.4rem, 22vw, 7rem)'
        : 'clamp(5rem, 25vw, 7.6rem)'

  const desktopGhostFontSize =
    current.ghostWord.length >= 7
      ? 'clamp(11rem, 17vw, 19rem)'
      : current.ghostWord.length === 6
        ? 'clamp(12.5rem, 19.5vw, 21.5rem)'
        : 'clamp(14rem, 22vw, 23.5rem)'

  // 0. Track whether the showcase section is scrolled into view
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // 1. Video Lifecycle: only play active video when scrolled into view
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return
      if (isInView && i === activeIdx) {
        video.play().catch(() => {})
      } else if (!video.paused) {
        video.pause()
      }
    })
  }, [activeIdx, isInView])

  // 2. GSAP Idle Floating Motion
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.to('.product-float', {
        y: -8,
        rotationZ: 1.1,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.35, from: 'start' },
      })
    },
    { scope: containerRef },
  )

  // 3. Pinned ScrollTrigger
  useGSAP(
    () => {
      const el = containerRef.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const scrollDistance = window.innerHeight * 2.8
      const step = 1 / (total - 1)

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: `+=${scrollDistance}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: step,
          duration: { min: 0.2, max: 0.4 },
          delay: 0.05,
          ease: 'power2.out',
        },
        onUpdate: (self) => {
          const idx = Math.min(Math.max(Math.round(self.progress * (total - 1)), 0), total - 1)
          setActiveIdx((prev) => (prev !== idx ? idx : prev))
        },
      })

      scrollTriggerRef.current = st
    },
    { scope: containerRef },
  )

  // 4. Color-Adaptive Background + Ghost Typography + 3D Slot Positioning
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const dur = reduced ? 0 : 0.68

      if (containerRef.current) {
        gsap.to(containerRef.current, {
          backgroundColor: current.bg,
          duration: reduced ? 0 : 0.75,
          ease: 'power3.inOut',
        })
      }

      if (!reduced) {
        gsap.killTweensOf('.showcase-ghost')
        gsap.fromTo(
          '.showcase-ghost',
          { xPercent: 4, opacity: 0 },
          { xPercent: 0, opacity: 0.24, duration: 0.75, ease: 'power2.out', clearProps: 'transform' },
        )
      }

      slotRefs.current.forEach((slot, i) => {
        if (!slot) return
        gsap.killTweensOf(slot)

        if (i === activeIdx) {
          gsap.to(slot, {
            xPercent: 0,
            scale: 1,
            rotateY: 0,
            opacity: 1,
            zIndex: 20,
            duration: dur,
            ease: 'power3.out',
          })
        } else if (i < activeIdx) {
          gsap.to(slot, {
            xPercent: -65,
            scale: 0.72,
            rotateY: 22,
            opacity: 0,
            zIndex: 5,
            duration: dur * 0.85,
            ease: 'power2.inOut',
          })
        } else {
          gsap.to(slot, {
            xPercent: 65,
            scale: 0.72,
            rotateY: -22,
            opacity: 0,
            zIndex: 5,
            duration: dur * 0.85,
            ease: 'power2.inOut',
          })
        }
      })

      if (!reduced) {
        gsap.killTweensOf('.showcase-text-reveal')
        gsap.fromTo(
          '.showcase-text-reveal',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' },
        )
      }
    },
    { dependencies: [activeIdx], scope: containerRef },
  )

  const jumpTo = (targetIdx: number) => {
    const clamped = ((targetIdx % total) + total) % total
    setActiveIdx(clamped)
    const st = scrollTriggerRef.current
    if (st) {
      const targetScroll = st.start + (clamped / (total - 1)) * (st.end - st.start)
      gsap.to(window, { scrollTo: targetScroll, duration: 0.65, ease: 'power2.inOut' })
    }
  }

  return (
    <section
      ref={containerRef}
      aria-labelledby="sip-of-happiness-title"
      style={{ backgroundColor: SHOWCASE_DRINKS[0].bg }}
      className="relative isolate flex min-h-[100dvh] w-full items-center overflow-hidden border-b-[1.5px] border-espresso/20 pt-[74px] pb-20 text-[#FAF4E8] sm:pt-20 sm:pb-12 lg:h-[100svh] lg:min-h-0 lg:py-0"
    >
      {/* Layer 1 (z-0): Radial spotlight behind the cup */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 65% 42%, ${current.glow}, transparent 58%)`,
        }}
        aria-hidden="true"
      />

      {/* Layer 1b (z-0): Corner-masked Beano's geometric tile texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,${CORNER_TILE_SVG}")`,
          backgroundSize: '160px 160px',
          WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 32%, black 100%)',
          maskImage: 'radial-gradient(ellipse at center, transparent 32%, black 100%)',
        }}
        aria-hidden="true"
      />

      {/* Desktop-only full-section ghost word (matches the wide editorial reference) */}
      <div
        aria-hidden="true"
        className="showcase-ghost pointer-events-none absolute inset-x-0 -top-[3%] z-10 hidden items-center justify-center px-2 text-center leading-[0.8] font-bold tracking-[-0.03em] whitespace-nowrap text-[#FAF4E8] uppercase opacity-[0.22] select-none lg:flex"
        style={{
          fontSize: desktopGhostFontSize,
          fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
        }}
      >
        {current.ghostWord}
      </div>

      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] items-center gap-3 px-5 sm:px-8 lg:h-full lg:grid-cols-[0.82fr_1.18fr] lg:gap-8 lg:px-14">
        {/* Product Stage */}
        <div
          className="relative order-1 flex h-[300px] w-full items-center justify-center overflow-visible sm:h-[360px] lg:order-2 lg:h-[86svh]"
          style={{ perspective: '1200px' }}
        >
          {/* Mobile-only ghost word anchored right behind the top of the cup */}
          <div
            aria-hidden="true"
            className="showcase-ghost pointer-events-none absolute inset-x-0 top-[4%] z-10 flex items-center justify-center text-center leading-[0.85] font-bold tracking-[-0.03em] whitespace-nowrap text-[#FAF4E8] uppercase opacity-[0.24] select-none lg:hidden"
            style={{
              fontSize: mobileGhostFontSize,
              fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
            }}
          >
            {current.ghostWord}
          </div>

          <div
            className="relative z-20 flex size-full items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {SHOWCASE_DRINKS.map((drink, i) => {
              const isNear =
                Math.abs(i - activeIdx) <= 1 ||
                (activeIdx === 0 && i === total - 1) ||
                (activeIdx === total - 1 && i === 0)
              return (
                <div
                  key={drink.slug}
                  ref={(el) => {
                    slotRefs.current[i] = el
                  }}
                  className={cx(
                    'absolute inset-0 flex items-center justify-center',
                    i === activeIdx ? 'pointer-events-auto' : 'pointer-events-none',
                  )}
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'center center',
                    opacity: i === 0 ? 1 : 0,
                  }}
                >
                  <div className="product-float flex items-center justify-center pt-4 lg:pt-0">
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el
                      }}
                      src={drink.video}
                      poster={drink.poster}
                      muted
                      loop
                      playsInline
                      disablePictureInPicture
                      preload={isNear ? 'auto' : 'metadata'}
                      aria-label={drink.name}
                      className="h-[290px] w-auto max-w-none scale-[1.15] object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.48)] sm:h-[350px] sm:scale-[1.16] lg:h-[90svh] lg:scale-[0.95]"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Left Foreground UI & Controls */}
        <div className="relative z-30 order-2 flex flex-col justify-center lg:order-1">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center rounded-full bg-orange px-3 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase shadow-xs sm:px-4 sm:py-1.5 sm:text-[12px]">
              ★ SIGNATURE DRINKS
            </span>
            <span className="text-[11px] font-bold tracking-[0.12em] text-[#FAF4E8]/85 uppercase tabular-nums sm:text-[13px]">
              {current.badge} · {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <p className="mt-3 hidden text-[13px] font-bold tracking-[0.15em] text-[#FAF4E8]/70 uppercase lg:block">
            A Sip Of Happiness
          </p>

          <h2
            id="sip-of-happiness-title"
            className="showcase-text-reveal mt-1.5 font-display text-[clamp(1.9rem,6.5vw,5.2rem)] leading-[0.96] font-extrabold tracking-[-0.03em] text-[#FAF4E8] lg:mt-2"
          >
            {current.name}
          </h2>

          <p className="showcase-text-reveal mt-1.5 max-w-[500px] text-[13.5px] leading-[1.48] text-[#FAF4E8]/88 sm:text-[15.5px] lg:mt-4 lg:text-[18px] lg:leading-[1.68]">
            {current.description}
          </p>

          <p className="showcase-text-reveal mt-2 font-display text-[24px] font-extrabold text-[#F3A261] tabular-nums sm:text-[30px] lg:mt-5 lg:text-[42px]">
            {current.price}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2.5 sm:gap-3 lg:mt-6 lg:gap-3.5">
            <Link
              to={`/menu?cat=${current.menuCat}`}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FAF4E8] px-5 text-[13px] font-extrabold text-espresso shadow-sm transition-transform hover:-translate-y-0.5 sm:h-11 sm:px-6 sm:text-[14px] lg:h-13 lg:px-7 lg:text-[15px]"
            >
              Order Now
              <ArrowUpRight className="size-4 lg:size-4.5" aria-hidden />
            </Link>
            <a
              href={SITE.talabat}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center rounded-full border border-[#FAF4E8]/45 bg-white/5 px-5 text-[13px] font-bold text-[#FAF4E8] transition-colors hover:border-[#FAF4E8] hover:bg-white/15 sm:h-11 sm:px-6 sm:text-[14px] lg:h-13 lg:px-7 lg:text-[15px]"
            >
              Talabat
            </a>
          </div>

          {/* Interactive Step Dots, Arrows & Scroll Cue */}
          <div className="mt-3.5 flex flex-wrap items-center gap-3 lg:mt-7 lg:gap-4">
            <div className="flex items-center gap-1.5 lg:gap-2">
              <button
                type="button"
                onClick={() => jumpTo(activeIdx - 1)}
                aria-label="Previous drink"
                className="grid size-8.5 place-items-center rounded-full border border-[#FAF4E8]/35 bg-white/5 text-[#FAF4E8] transition-colors hover:border-[#FAF4E8] hover:bg-[#FAF4E8] hover:text-espresso lg:size-11"
              >
                <ArrowLeft className="size-3.5 lg:size-4.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => jumpTo(activeIdx + 1)}
                aria-label="Next drink"
                className="grid size-8.5 place-items-center rounded-full bg-orange text-white transition-colors hover:bg-orange-deep lg:size-11"
              >
                <ArrowRight className="size-3.5 lg:size-4.5" aria-hidden />
              </button>
            </div>

            <div className="flex items-center gap-2 lg:gap-2.5" role="tablist" aria-label="Choose signature drink">
              {SHOWCASE_DRINKS.map((d, i) => (
                <button
                  key={d.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === activeIdx}
                  aria-label={`Show ${d.name}`}
                  onClick={() => jumpTo(i)}
                  className={cx(
                    'h-2.5 rounded-full transition-all duration-300 lg:h-3',
                    i === activeIdx ? 'w-7 bg-[#FAF4E8] lg:w-9' : 'w-2.5 bg-[#FAF4E8]/35 hover:bg-[#FAF4E8]/65 lg:w-3',
                  )}
                />
              ))}
            </div>

            <span className="hidden items-center gap-1.5 border-l border-[#FAF4E8]/25 pl-4 text-[13px] font-semibold text-[#FAF4E8]/75 lg:inline-flex">
              Scroll to explore
              <ArrowDown className="size-4" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}