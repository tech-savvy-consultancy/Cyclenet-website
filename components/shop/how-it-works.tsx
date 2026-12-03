import { MessageCircle, ShoppingBasket, Truck, type LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { AnimatedSection } from './animated-section'

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShoppingBasket,
    title: 'Choose your groceries',
    description:
      'Browse the shelves and pick the staples, drinks and breakfast favourites your family needs.',
  },
  {
    icon: MessageCircle,
    title: 'Send your list',
    description:
      'Message us on WhatsApp with your items and who they are for. We confirm stock and the total before anything is packed.',
  },
  {
    icon: Truck,
    title: 'We pack and deliver',
    description:
      'Your order is packed with care, and delivery to your family in Zimbabwe is arranged with you.',
  },
]

export function HowItWorks() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Why families shop with us
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Shop from abroad. Feed the people you love.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-balance">
            Vulindlela Supermark is a grocery shop in Bulawayo, built for Zimbabweans who live abroad and still
            want the pantry full back home.
          </p>
        </AnimatedSection>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <AnimatedSection key={step.title}>
                <Card className="h-full gap-4 border-border bg-card p-6 transition-shadow hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </Card>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
