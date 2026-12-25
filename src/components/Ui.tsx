import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { type Tag } from '../data'
import { cx } from '../lib/hooks'

// ---------------------------------------------------------------------------
// Brand mark

export function Logo({ tone = 'orange', className }: { tone?: 'orange' | 'cream'; className?: string }) {
  return (
    <img
      src={tone === 'cream' ? '/images/beanos/logo-cream.png' : '/images/beanos/logo.png'}
      alt="Beano's Café"
      className={cx('w-auto select-none', className ?? 'h-8')}
      draggable={false}
    />
  )
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.8c0-.8.2-1.4 1.5-1.4h1.6V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8v2.9h2.6V21h3Z" />
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Buttons

export type ButtonVariant = 'primary' | 'dark' | 'cream' | 'outline' | 'outline-light'

export function ActionLink({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon,
  arrow = true,
  children,
  className,
}: {
  to?: string
  href?: string
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  arrow?: boolean
  children: ReactNode
  className?: string
}) {
  const cls = cx('btn', `btn-${variant}`, `btn-${size}`, className)
  const content = (
    <>
      {icon}
      {children}
      {arrow && <ArrowUpRight className="size-4" aria-hidden />}
    </>
  )
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {content}
      </a>
    )
  return (
    <Link to={to ?? '/'} className={cls}>
      {content}
    </Link>
  )
}

// ---------------------------------------------------------------------------
// Tags and section labels

const tagStyles: Record<Tag, string> = {
  popular: 'bg-orange text-espresso',
  new: 'bg-espresso text-cream',
  spicy: 'bg-flame text-espresso',
  veg: 'bg-butter text-espresso',
  vegan: 'bg-shell text-espresso',
  protein: 'bg-cobalt text-cream',
}

export function TagPill({ tag, label }: { tag: Tag; label: string }) {
  return (
    <span className={cx('inline-flex h-6 items-center rounded-[6px] px-2 text-[10.5px] font-bold tracking-[0.08em] uppercase', tagStyles[tag])}>
      {label}
    </span>
  )
}

/** Small numbered label that opens each home section. */
export function SectionLabel({ n, tone = 'ink', children, className }: { n?: string; tone?: 'ink' | 'cream'; children: ReactNode; className?: string }) {
  return (
    <p className={cx('label', tone === 'cream' ? 'text-cream/75' : 'text-espresso/75', className)}>
      {n && <span className={cx('tabular-nums', tone === 'cream' ? 'text-orange' : 'text-orange-ink')}>{n}</span>}
      <span className={cx('inline-block size-2', tone === 'cream' ? 'bg-orange' : 'bg-orange-ink')} aria-hidden />
      {children}
    </p>
  )
}

// ---------------------------------------------------------------------------
// Page intro used by the inner pages

export function PageIntro({ label, title, body, children }: { label: string; title: string; body?: string; children?: ReactNode }) {
  return (
    <section className="border-b-[1.5px] border-espresso/12">
      <div className="container-page pt-10 pb-10 md:pt-16 md:pb-14">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-4 max-w-[920px] font-display text-[clamp(2.8rem,1.5rem+5.4vw,5.6rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-espresso lowercase">
          {title}
        </h1>
        {body && <p className="mt-5 max-w-[620px] text-[16.5px] leading-[1.75] text-muted">{body}</p>}
        {children}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Closing call to action, shared by every page

export function CtaBand({
  title = "find your beano's.",
  body = 'Order delivery, or pull up a chair at any of our 20+ cafés across Egypt.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="container-page pt-4 pb-24 md:py-14">
      <div className="relative isolate overflow-hidden rounded-[24px] border-2 border-espresso bg-orange px-5 py-7 text-center text-espresso shadow-hard sm:px-8 sm:py-10 md:rounded-panel md:px-12 md:py-14">
        <img
          src="/images/brand/cta-orange-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-orange/65"
          aria-hidden="true"
        />

        <p className="font-display text-[11px] font-extrabold tracking-[0.14em] text-espresso/85 uppercase sm:text-[12px]">
          Your everyday zone
        </p>

        <h2 className="mx-auto mt-2 max-w-[16ch] font-display text-[clamp(2rem,8.5vw,3.6rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-espresso lowercase sm:max-w-none">
          {title}
        </h2>

        <p className="mx-auto mt-2.5 max-w-[34ch] text-[14px] leading-[1.5] text-espresso/90 sm:max-w-[46ch] sm:text-[16px]">
          {body}
        </p>

        {/* Mobile: full-width primary CTA + 2-column secondary grid | Desktop: centered inline row */}
        <div className="mx-auto mt-5 grid max-w-[360px] grid-cols-2 gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 md:mt-7">
          <Link
            to="/locations"
            className="col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-espresso bg-cream px-6 font-display text-[14.5px] font-extrabold text-espresso shadow-[3px_3px_0_0_#23140E] transition-transform active:translate-x-[1px] active:translate-y-[1px] sm:col-auto sm:h-12"
          >
            Find a café
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>

          <Link
            to="/menu"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border-2 border-espresso bg-orange px-4 font-display text-[13.5px] font-bold text-espresso shadow-[3px_3px_0_0_#23140E] transition-colors hover:bg-butter sm:h-12 sm:px-6 sm:text-[14.5px]"
          >
            See the menu
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
          </Link>

          <Link
            to="/order"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border-2 border-espresso bg-orange px-4 font-display text-[13.5px] font-bold text-espresso shadow-[3px_3px_0_0_#23140E] transition-colors hover:bg-butter sm:h-12 sm:px-6 sm:text-[14.5px]"
          >
            Order delivery
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}