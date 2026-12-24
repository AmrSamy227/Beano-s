import { ActionLink, SectionLabel } from '../components/Ui'
import { useDocumentTitle } from '../lib/hooks'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="border-b-[1.5px] border-espresso/12">
      <div className="container-page flex min-h-[68vh] flex-col items-center justify-center py-20 text-center">
        <SectionLabel>404</SectionLabel>
        <h1 className="mt-4 font-display text-[clamp(2.9rem,1.5rem+6.6vw,6.2rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-espresso lowercase">
          This cup is <span className="text-orange-ink">empty.</span>
        </h1>
        <p className="mt-5 max-w-[440px] text-[16px] leading-relaxed text-muted">The page you are after has moved or never existed. The menu is still very much here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ActionLink to="/" size="lg">
            Back home
          </ActionLink>
          <ActionLink to="/menu" variant="outline" size="lg">
            Browse the menu
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
