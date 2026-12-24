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
      <a href="#main" className="sr-only rounded-[10px] bg-orange px-4 py-2 text-espresso focus:not-sr-only focus:pointer-events-auto focus:absolute focus:top-3 focus:left-3 focus:z-50">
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
      <p role="status" className="rounded-[12px] border-2 border-cream/25 bg-espresso px-4 py-3 text-[14px] leading-relaxed text-cream">
        You are on the list. First look lands in your inbox.
      </p>
    )
  return (
    <form onSubmit={submit} noValidate aria-busy={state === 'loading'} className="flex flex-col gap-2">
      <label htmlFor="nl-email" className="text-[12px] font-semibold tracking-[0.08em] text-cream/70 uppercase">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'nl-err' : undefined}
          className="h-12 min-w-0 flex-1 rounded-[12px] border-2 border-cream/25 bg-espresso/80 px-3 text-[14px] text-cream transition-colors placeholder:text-cream/50 hover:border-cream/50 focus:border-orange"
        />
        <button type="submit" disabled={state === 'loading'} className="btn btn-primary btn-md shrink-0">
          {state === 'loading' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      {error && (
        <p id="nl-err" role="alert" className="text-[12.5px] font-medium text-butter">
          {error}
        </p>
      )}
    </form>
  )
}

// ---------------------------------------------------------------------------
// Brand Footer with Doodles, Bauhaus Watermark & Items

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-espresso to-[#1b0b08] pb-24 text-cream lg:pb-0">
      <h2 className="sr-only">Beano&apos;s Café footer</h2>

      {/* Subtle brand doodles & Bauhaus watermark */}
      <svg viewBox="0 0 120 120" fill="none" className="pointer-events-none absolute top-8 right-10 size-24 text-orange/15" aria-hidden="true">
        <path d="M35 20c-4 6 4 11 0 17M52 16c-4 6 4 11 0 17M69 20c-4 6 4 11 0 17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M22 46h60v22c0 16-13 28-30 28S22 84 22 68V46Z" stroke="currentColor" strokeWidth="3" />
        <path d="M82 52h10a8 8 0 0 1 0 16H82" stroke="currentColor" strokeWidth="3" />
      </svg>

      <img
        src="/images/brand/bauhaus-cup.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-10 w-64 opacity-[0.06] select-none"
      />

      <div className="container-page relative z-10 grid gap-10 pt-14 pb-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_0.95fr_1.3fr] lg:gap-12">
        <div>
          <Logo tone="cream" className="h-8" />
          <p className="mt-5 max-w-[300px] text-[15px] leading-relaxed text-cream/75">{FOOTER.blurb}</p>
          <p className="mt-5 font-display text-[22px] leading-tight font-bold text-orange">The place that grows with you.</p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Beano's on Instagram"
              className="grid size-11 place-items-center rounded-[12px] border-[1.5px] border-cream/25 text-cream transition-colors hover:border-cream hover:bg-cream hover:text-espresso"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Beano's on Facebook"
              className="grid size-11 place-items-center rounded-[12px] border-[1.5px] border-cream/25 text-cream transition-colors hover:border-cream hover:bg-cream hover:text-espresso"
            >
              <FacebookIcon className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-explore">
          <h3 id="footer-explore" className="label text-orange">
            Explore
          </h3>
          <ul className="mt-3 flex flex-col">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="inline-flex min-h-11 items-center text-[15px] text-cream/75 transition-colors hover:text-cream hover:underline hover:decoration-orange hover:decoration-2 hover:underline-offset-4">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="label text-orange">Order &amp; follow</h3>
          <ul className="mt-3 flex flex-col">
            {[...FOOTER.orderLinks, ...FOOTER.socialLinks].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] text-cream/75 transition-colors hover:text-cream"
                >
                  {l.label}
                  <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label text-orange">{FOOTER.newsletter.title}</h3>
          <p className="mt-3 mb-4 text-[14px] leading-relaxed text-cream/75">{FOOTER.newsletter.body}</p>
          <NewsletterForm />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container-page relative z-10 flex flex-col gap-3 border-t-[1.5px] border-cream/15 py-6 text-[12.5px] text-cream/60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Beano&apos;s Café. All rights reserved.</p>
        <p className="max-w-[560px]">{SITE.menuNote}</p>
        <a href="#main" className="inline-flex min-h-11 items-center font-semibold text-cream/85 underline decoration-orange decoration-2 underline-offset-4 hover:text-cream">
          Back to top
        </a>
      </div>

      {/* Oversized Brand Wordmark + Brand Item Stamp */}
      <div className="container-page relative z-10 flex flex-wrap items-end justify-between gap-6 pb-8" aria-hidden>
        <img src="/images/beanos/logo-cream.png" alt="" className="w-full max-w-[460px] select-none" draggable={false} loading="lazy" />
        <div className="hidden items-center gap-3 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-[12px] font-semibold text-cream/80 sm:flex">
          <span className="inline-block size-2 rounded-full bg-orange" />
          100% Arabica · Baked Fresh Daily · 22 Cafés Across Egypt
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
