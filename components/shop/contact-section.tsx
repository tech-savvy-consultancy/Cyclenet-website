import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { shop, whatsappLink } from '@/lib/shop-data'
import { AnimatedSection } from './animated-section'

export function ContactSection() {
  return (
    <section id="contact" className="bg-muted/60 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Orders and enquiries</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Send your list. We take it from here.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground text-balance">
            Message us on WhatsApp with what you need and who it is for. We confirm availability and the total
            before anything is packed.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="flex flex-col gap-5 bg-primary p-6 text-primary-foreground md:col-span-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">Order on WhatsApp</h3>
                <p className="mt-1 text-sm text-primary-foreground/85">
                  The quickest way to place an order or ask about a product.
                </p>
              </div>
              <Button variant="secondary" size="lg" className="h-12 w-fit rounded-full px-8" asChild>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Chat with us
                </a>
              </Button>
            </Card>

            <Card className="gap-3 bg-card p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-medium text-foreground">Phone</h3>
              <p className="text-sm text-muted-foreground">{shop.phoneDisplay}</p>
            </Card>

            <Card className="gap-3 bg-card p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-medium text-foreground">Email</h3>
              <p className="break-all text-sm text-muted-foreground">{shop.email}</p>
            </Card>

            <Card className="gap-3 bg-card p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-medium text-foreground">Shop</h3>
              <p className="text-sm text-muted-foreground">
                {shop.address.map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </Card>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
