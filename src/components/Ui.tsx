import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { SITE, type Tag } from '../data'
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
  title = "Find your Beano's.",
  body = 'Order delivery, or pull up a chair at any of our 20+ cafés across Egypt.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="container-page py-14 md:py-20">
      <div className="relative overflow-hidden rounded-panel border-2 border-espresso bg-orange px-5 py-12 text-center text-espresso shadow-hard md:px-12 md:py-16">
        <p className="label justify-center text-espresso/75">your everyday zone</p>
        <h2 className="mx-auto mt-4 max-w-[900px] font-display text-[clamp(2.4rem,1.3rem+5.2vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] lowercase">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-espresso">{body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ActionLink to="/locations" variant="cream" size="lg">
            Find a café
          </ActionLink>
          <ActionLink to="/menu" variant="outline" size="lg">
            See the menu
          </ActionLink>
          <ActionLink href={SITE.talabat} variant="outline" size="lg">
            Order delivery
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
