import { motion, useScroll } from 'motion/react'
import type { ReactNode } from 'react'

import { cx } from '../lib/hooks'

export const EASE = [0.22, 1, 0.36, 1] as const

/** Fades and lifts its children once when they scroll into view. */
export function Reveal({ children, delay = 0, y = 16, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** One full-bleed orange ticker. It pauses on hover and stops for reduced motion. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  return (
    <div className={cx('marquee relative flex overflow-hidden select-none', className)} aria-hidden>
      <div className="marquee-track flex w-max shrink-0 animate-marquee items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {items.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-5 pr-5 font-display text-[clamp(1.15rem,2vw,1.6rem)] font-bold tracking-[-0.01em] whitespace-nowrap lowercase">
                {item}
                <span className="inline-block size-2.5 shrink-0 bg-espresso" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Thin orange bar at the very top that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-orange" aria-hidden />
}
