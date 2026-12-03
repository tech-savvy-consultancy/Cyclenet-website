import { Button } from '@/components/ui/button'
import { offers, type Tone } from '@/lib/shop-data'
import { AnimatedSection } from './animated-section'

const toneStyles: Record<Tone, { card: string; badge: string; button: 'secondary' | 'default' }> = {
  primary: {
    card: 'bg-primary text-primary-foreground',
    badge: 'bg-secondary text-secondary-foreground',
    button: 'secondary',
  },
  gold: {
    card: 'bg-secondary text-secondary-foreground',
    badge: 'bg-primary text-primary-foreground',
    button: 'default',
  },
  sale: {
    card: 'bg-sale text-sale-foreground',
    badge: 'bg-background text-foreground',
    button: 'secondary',
  },
}

export function DiscountBanners() {
  return (
    <section id="offers" className="bg-muted/60 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Current offers</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Save on the things your family uses most.
          </h2>
        </AnimatedSection>

        <div className="grid gap-4 md:grid-cols-3">
          {offers.map((offer) => {
            const style = toneStyles[offer.tone]
            return (
              <AnimatedSection key={offer.title}>
                <article className={`flex h-full min-h-80 flex-col justify-between rounded-2xl p-8 ${style.card}`}>
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 font-display text-2xl font-semibold ${style.badge}`}
                    >
                      {offer.badge}
                    </span>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
                      {offer.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-balance">
                      {offer.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-90 text-balance">{offer.description}</p>
                  </div>
                  <Button variant={style.button} className="mt-8 w-fit rounded-full px-6" asChild>
                    <a href={offer.cta.href}>{offer.cta.label}</a>
                  </Button>
                </article>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
