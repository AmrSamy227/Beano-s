import { ArrowUpRight, BookOpen, Coffee, Home as HomeIcon, MapPin, ShoppingBag } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { FOOTER, NAV, SITE } from '../data'
import { cx, postJson } from '../lib/hooks'
import { validateSubscribe } from '../shared/validation'
import { FacebookIcon, InstagramIcon, Logo } from './Ui'

// ---------------------------------------------------------------------------
// Floating Pill Navbar (only centered logo on mobile; full nav on desktop)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const useDarkGlass = isHome && !scrolled

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cx(
      'relative inline-flex h-10 items-center text-[14.5px] font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-[2px] after:origin-left after:bg-orange after:transition-transform after:duration-200',
      useDarkGlass
        ? isActive
          ? 'text-white after:scale-x-100'
          : 'text-white/85 after:scale-x-0 hover:text-white hover:after:scale-x-100'
        : isActive
          ? 'text-espresso after:scale-x-100'
          : 'text-espresso/75 after:scale-x-0 hover:text-espresso hover:after:scale-x-100',
    )

  return (
    <header className={cx('pointer-events-none z-50 w-full', isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0')}>
      <a
        href="#main"
        className="sr-only rounded-[10px] bg-orange px-4 py-2 text-espresso focus:not-sr-only focus:pointer-events-auto focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>

      <div className="container-page py-3">
        <div
          className={cx(
            'pointer-events-auto flex h-[56px] items-center justify-center gap-4 rounded-full border px-4 transition-all duration-300 md:h-[60px] md:px-6 lg:justify-between',
            useDarkGlass
              ? 'border-white/25 bg-espresso/45 text-white shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md'
              : 'border-espresso/15 bg-shell/90 text-espresso shadow-[0_6px_24px_-8px_rgba(36,21,15,0.14)] backdrop-blur-md',
          )}
        >
          <Link
            to="/"
            aria-label="Beano's Café home"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-10 shrink-0 items-center rounded-full"
          >
            <Logo tone={useDarkGlass ? 'cream' : 'orange'} className="h-6 md:h-7" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={linkClass}>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Beano's on Instagram"
              className={cx(
                'grid size-9 place-items-center rounded-full border transition-colors',
                useDarkGlass
                  ? 'border-white/25 text-white hover:border-white hover:bg-white hover:text-espresso'
                  : 'border-espresso/15 text-espresso hover:border-espresso hover:bg-espresso hover:text-cream',
              )}
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href={SITE.talabat}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-orange px-4 text-[13.5px] font-bold text-white shadow-xs transition-colors hover:bg-orange-deep"
            >
              <ShoppingBag className="size-3.5" aria-hidden />
              Order Now
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// Newsletter

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [error, setError] = useState<string>()

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errors = validateSubscribe({ email })
    if (errors.email) {
      setError(errors.email)
      return
    }
    setError(undefined)
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (res.ok) setState('done')
    else {
      setState('idle')
      setError(res.fieldErrors?.email ?? res.error)
    }
  }

  if (state === 'done')
    return (
      <p
        role="status"
        className="rounded-[12px] border border-cream/25 bg-[#2A080E]/80 px-3.5 py-2.5 text-[13px] leading-relaxed text-cream backdrop-blur-sm lg:px-4 lg:py-3 lg:text-[14px]"
      >
        You are on the list. First look lands in your inbox.
      </p>
    )
  return (
    <form onSubmit={submit} noValidate aria-busy={state === 'loading'} className="flex flex-col gap-1.5 lg:gap-2">
      <label
        htmlFor="nl-email"
        className="sr-only text-[12px] font-semibold tracking-[0.08em] text-cream/75 uppercase lg:not-sr-only"
      >
        Email address
      </label>
      <div className="flex flex-row gap-2">
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'nl-err' : undefined}
          className="h-10 min-w-0 flex-1 rounded-[10px] border border-cream/25 bg-[#24070C]/75 px-3 text-[13px] text-cream backdrop-blur-sm transition-colors placeholder:text-cream/55 hover:border-cream/50 focus:border-orange focus:outline-none lg:h-12 lg:rounded-[12px] lg:px-3.5 lg:text-[14px]"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="btn btn-primary h-10 shrink-0 px-4 text-[13px] lg:btn-md lg:h-12 lg:text-[14px]"
        >
          {state === 'loading' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      {error && (
        <p id="nl-err" role="alert" className="text-[12px] font-medium text-butter">
          {error}
        </p>
      )}
    </form>
  )
}

// ---------------------------------------------------------------------------
// Immersive Burgundy Illustrated Footer (Single-screen fit on mobile)

export function Footer() {
  return (
    <footer className="relative isolate flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#26070D] pt-[76px] pb-[84px] text-cream lg:block lg:min-h-0 lg:pt-0 lg:pb-0">
      <h2 className="sr-only">Beano&apos;s Café footer</h2>

      {/* Responsive Illustrated Café Backgrounds */}
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        <img
          src="/images/footer/footer-bg-mobile.jpg"
          alt=""
          loading="lazy"
          className="size-full object-cover object-top lg:hidden"
        />
        <img
          src="/images/footer/footer-bg-desktop.jpg"
          alt=""
          loading="lazy"
          className="hidden size-full object-cover object-top lg:block"
        />
      </div>

      {/* Burgundy Readability Gradient Scrim */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#2A080E]/65 via-[#26070D]/82 via-55% to-[#22060B] lg:from-[#2A080E]/20 lg:via-[#26070D]/75 lg:via-58% lg:to-[#22060B]"
        aria-hidden="true"
      />

      {/* Main Content Grid (2 columns for links on mobile, 4 columns on desktop) */}
      <div className="container-page relative z-10 grid grid-cols-2 gap-x-4 gap-y-4 pt-3 pb-4 lg:grid-cols-[1.25fr_0.7fr_0.95fr_1.3fr] lg:gap-12 lg:pt-56 lg:pb-12 xl:pt-64">
        {/* Brand Column: Logo + Socials inline on mobile */}
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between lg:block">
            <Logo tone="cream" className="h-6 drop-shadow-sm lg:h-8" />
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Beano's on Instagram"
                className="grid size-9 place-items-center rounded-[10px] border border-cream/30 bg-[#26070D]/45 text-cream"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Beano's on Facebook"
                className="grid size-9 place-items-center rounded-[10px] border border-cream/30 bg-[#26070D]/45 text-cream"
              >
                <FacebookIcon className="size-4" />
              </a>
            </div>
          </div>

          <p className="mt-2 max-w-[320px] text-[13px] leading-snug text-cream/85 lg:mt-5 lg:text-[15px] lg:leading-relaxed">
            {FOOTER.blurb}
          </p>
          <p className="mt-1.5 font-display text-[15.5px] leading-tight font-bold text-orange lg:mt-5 lg:text-[22px]">
            The place that grows with you.
          </p>

          {/* Desktop-only social buttons */}
          <div className="mt-6 hidden items-center gap-3 lg:flex">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Beano's on Instagram"
              className="grid size-11 place-items-center rounded-[12px] border-[1.5px] border-cream/30 bg-[#26070D]/45 text-cream backdrop-blur-xs transition-colors hover:border-cream hover:bg-cream hover:text-espresso"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Beano's on Facebook"
              className="grid size-11 place-items-center rounded-[12px] border-[1.5px] border-cream/30 bg-[#26070D]/45 text-cream backdrop-blur-xs transition-colors hover:border-cream hover:bg-cream hover:text-espresso"
            >
              <FacebookIcon className="size-5" />
            </a>
          </div>
        </div>

        {/* Mobile Left Column: Explore */}
        <nav aria-labelledby="footer-explore" className="col-span-1">
          <h3 id="footer-explore" className="label text-[11px] text-orange lg:text-[12px]">
            Explore
          </h3>
          <ul className="mt-1.5 flex flex-col lg:mt-3">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="inline-flex py-1 text-[13px] text-cream/85 transition-colors hover:text-cream hover:underline hover:decoration-orange hover:decoration-2 hover:underline-offset-4 lg:min-h-11 lg:items-center lg:py-0 lg:text-[15px]"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Right Column: Order & Follow */}
        <div className="col-span-1">
          <h3 className="label text-[11px] text-orange lg:text-[12px]">Order &amp; follow</h3>
          <ul className="mt-1.5 flex flex-col lg:mt-3">
            {[...FOOTER.orderLinks, ...FOOTER.socialLinks].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 py-1 text-[12.5px] whitespace-nowrap text-cream/85 transition-colors hover:text-cream lg:min-h-11 lg:gap-1.5 lg:py-0 lg:text-[15px]"
                >
                  <span className="truncate">{l.label}</span>
                  <ArrowUpRight
                    className="size-3 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:size-3.5"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="label text-[11px] text-orange lg:text-[12px]">{FOOTER.newsletter.title}</h3>
          <p className="mt-1 mb-2.5 text-[12.5px] leading-snug text-cream/85 lg:mt-3 lg:mb-4 lg:text-[14px] lg:leading-relaxed">
            {FOOTER.newsletter.body}
          </p>
          <NewsletterForm />
        </div>
      </div>

      {/* Bottom Legal Bar + Compact Wordmark */}
      <div className="relative z-10">
        <div className="container-page flex flex-col gap-1.5 border-t border-cream/20 py-3 text-[11px] text-cream/70 md:flex-row md:items-center md:justify-between lg:gap-3 lg:py-6 lg:text-[12.5px]">
          <div className="flex items-center justify-between md:contents">
            <p>© {new Date().getFullYear()} Beano&apos;s Café. All rights reserved.</p>
            <a
              href="#main"
              className="inline-flex items-center font-semibold text-cream/90 underline decoration-orange decoration-2 underline-offset-4 hover:text-cream md:order-3 lg:min-h-10"
            >
              Back to top
            </a>
          </div>
          <p className="max-w-[560px] text-[10.5px] leading-tight text-cream/55 md:order-2 lg:text-[12.5px] lg:text-cream/70">
            {SITE.menuNote}
          </p>
        </div>

        {/* Oversized Brand Wordmark + Brand Stamp */}
        <div
          className="container-page flex items-center justify-between gap-3 pb-3 lg:items-end lg:gap-5 lg:pb-8"
          aria-hidden
        >
          <img
            src="/images/beanos/logo-cream.png"
            alt=""
            className="w-[130px] select-none sm:w-[220px] lg:w-full lg:max-w-[460px]"
            draggable={false}
            loading="lazy"
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-[#26070D]/60 px-3 py-1.5 text-[10px] font-semibold text-cream/85 backdrop-blur-xs sm:text-[12px] lg:gap-2.5 lg:px-4 lg:py-2">
            <span className="inline-block size-1.5 shrink-0 rounded-full bg-orange lg:size-2" />
            <span className="lg:hidden">100% Arabica · 22 Cafés</span>
            <span className="hidden lg:inline">100% Arabica · Baked Fresh Daily · 22 Cafés Across Egypt</span>
          </div>
        </div>
      </div>

      <MobileBottomNav />
    </footer>
  )
}

// ---------------------------------------------------------------------------
// Mobile App Thumb-Zone Bottom Navigation Bar (< lg)

function MobileBottomNav() {
  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    cx(
      'flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[14px] text-[10.5px] font-bold transition-colors',
      isActive ? 'text-crimson bg-crimson/10' : 'text-espresso/70 hover:text-espresso',
    )

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-1 rounded-[20px] border border-espresso/15 bg-shell/95 p-1.5 text-espresso shadow-[0_12px_32px_-8px_rgba(36,21,15,0.25)] backdrop-blur-md lg:hidden"
    >
      <NavLink to="/" end className={navItemClass}>
        <HomeIcon className="size-4.5" aria-hidden />
        <span>Home</span>
      </NavLink>
      <NavLink to="/menu" className={navItemClass}>
        <Coffee className="size-4.5" aria-hidden />
        <span>Menu</span>
      </NavLink>
      <NavLink to="/locations" className={navItemClass}>
        <MapPin className="size-4.5" aria-hidden />
        <span>Cafés</span>
      </NavLink>
      <NavLink to="/story" className={navItemClass}>
        <BookOpen className="size-4.5" aria-hidden />
        <span>Story</span>
      </NavLink>
      <a
        href={SITE.talabat}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[14px] bg-orange text-[10.5px] font-extrabold text-white shadow-xs transition-colors hover:bg-orange-deep"
      >
        <ShoppingBag className="size-4.5" aria-hidden />
        <span>Order</span>
      </a>
    </nav>
  )
}