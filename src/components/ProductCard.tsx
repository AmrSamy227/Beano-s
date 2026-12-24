import { productPhoto, TAG_LABEL, type Product } from '../data'
import { cx } from '../lib/hooks'
import { TagPill } from './Ui'

/** One menu item: supports 2-column grid card or horizontal side-image list card. */
export function ProductCard({
  item,
  variant = 'grid',
  className,
}: {
  item: Product
  variant?: 'grid' | 'list'
  className?: string
}) {
  const tags = item.tags?.slice(0, 2) ?? []

  if (variant === 'list') {
    return (
      <article
        className={cx(
          'group flex items-center gap-3.5 overflow-hidden rounded-[16px] border-[1.5px] border-espresso/15 bg-white p-3 transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-espresso sm:gap-4 sm:p-4',
          className,
        )}
      >
        <div className="relative size-24 shrink-0 overflow-hidden rounded-[12px] bg-shell p-1.5 sm:size-28">
          <img
            src={productPhoto(item.photo)}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="cutout size-full object-contain transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.05]"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <TagPill key={t} tag={t} label={TAG_LABEL[t]} />
              ))}
            </div>
          )}
          <div className="flex items-start justify-between gap-2.5">
            <h3 className="font-display text-[16.5px] leading-[1.15] font-bold text-espresso sm:text-[18.5px]">{item.name}</h3>
            <p className="shrink-0 text-right font-display text-[15.5px] leading-none font-extrabold whitespace-nowrap text-crimson tabular-nums sm:text-[17px]">
              {item.price}{' '}
              <span className="font-sans text-[10px] font-bold tracking-[0.08em] text-muted uppercase">EGP</span>
            </p>
          </div>
          <p className="line-clamp-2 text-[12.5px] leading-relaxed text-muted sm:text-[13.5px]">{item.description}</p>
          {item.note && <p className="text-[11.5px] font-semibold text-cobalt">{item.note}</p>}
        </div>
      </article>
    )
  }

  return (
    <article
      className={cx(
        'group flex h-full flex-col overflow-hidden rounded-tile border-[1.5px] border-espresso/15 bg-white transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-espresso',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white sm:aspect-[3/2]">
        <img
          src={productPhoto(item.photo)}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="cutout size-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />
        {tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-wrap gap-1 sm:top-3 sm:left-3 sm:gap-1.5">
            {tags.map((t) => (
              <TagPill key={t} tag={t} label={TAG_LABEL[t]} />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t-[1.5px] border-espresso/10 p-2.5 sm:gap-1.5 sm:p-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <h3 className="font-display text-[15px] leading-[1.15] font-bold text-espresso sm:text-[18.5px]">{item.name}</h3>
          <p className="shrink-0 font-display text-[14.5px] leading-none font-bold whitespace-nowrap text-crimson tabular-nums sm:text-right sm:text-[17px] sm:text-espresso">
            <span className="mr-1 font-sans text-[9.5px] font-bold tracking-[0.08em] text-muted uppercase">EGP</span>
            {item.price}
          </p>
        </div>
        <p className="line-clamp-2 text-[12px] leading-relaxed text-muted sm:text-[13.5px]">{item.description}</p>
        {item.note && <p className="text-[11px] font-semibold text-cobalt sm:text-[12px]">{item.note}</p>}
      </div>
    </article>
  )
}
