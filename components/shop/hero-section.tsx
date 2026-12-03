import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      <Image
        src="/grocery/hero.png"
        alt=""
        fill
        priority
        quality={75}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-primary/85" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground">
            Bulawayo &middot; Serving the diaspora
          </p>
          <h1 className="mb-6 font-display text-5xl font-semibold tracking-tight text-primary-foreground text-balance md:text-7xl">
            Groceries for home, chosen with love from abroad.
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-primary-foreground/85 text-balance md:text-xl">
            Vulindlela Supermark is a grocery shop for families abroad. Order Mazoe, Cerevita, rice, mealie
            meal and everyday essentials for the people you love back home.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" variant="secondary" className="h-12 rounded-full px-8 text-base" asChild>
              <a href="#products">Shop groceries</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-primary-foreground/40 bg-transparent px-8 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              asChild
            >
              <a href="#offers">View offers</a>
            </Button>
          </div>
        </div>
      </div>

      <a
        href="#offers"
        aria-label="Scroll to offers"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  )
}
