'use client'

import { useEffect, useRef, useState, type TouchEvent } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { carouselSlides } from '@/lib/shop-data'
import { AnimatedSection } from './animated-section'

const AUTOPLAY_DELAY_MS = 5000
const SWIPE_THRESHOLD_PX = 50

export function ProductCarousel() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const count = carouselSlides.length

  const goTo = (index: number) => setCurrent((index + count) % count)
  const next = () => goTo(current + 1)
  const prev = () => goTo(current - 1)

  useEffect(() => {
    if (isPaused) return
    const timer = setTimeout(() => {
      setCurrent((index) => (index + 1) % count)
    }, AUTOPLAY_DELAY_MS)
    return () => clearTimeout(timer)
  }, [current, isPaused, count])

  const handleTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > SWIPE_THRESHOLD_PX) {
      if (delta < 0) next()
      else prev()
    }
    touchStartX.current = null
  }

  return (
    <AnimatedSection>
      <div
        className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Vulindlela Supermark highlights"
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {carouselSlides.map((slide, index) => (
            <div
              key={slide.title}
              className="relative w-full flex-shrink-0"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={index !== current}
            >
              <div className="relative min-h-[26rem] md:min-h-[30rem]">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  quality={70}
                  priority={index === 0}
                  loading={index === 0 ? undefined : 'lazy'}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/75 to-primary/20" />

                <div className="relative z-10 flex h-full items-center px-8 py-16 md:px-16 md:py-20">
                  <div className="max-w-xl">
                    <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/75">
                      {slide.eyebrow}
                    </span>
                    <h3 className="mb-4 font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">
                      {slide.title}
                    </h3>
                    <p className="mb-8 text-base leading-relaxed text-primary-foreground/85 text-balance md:text-lg">
                      {slide.description}
                    </p>
                    <Button size="lg" variant="secondary" className="rounded-full px-8" asChild>
                      <a href={slide.cta.href}>{slide.cta.label}</a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/20 bg-background/20 text-primary-foreground backdrop-blur-md transition-colors hover:bg-background/40"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/20 bg-background/20 text-primary-foreground backdrop-blur-md transition-colors hover:bg-background/40"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {carouselSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === current}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === current
                  ? 'w-8 bg-primary-foreground'
                  : 'w-2 bg-primary-foreground/40 hover:bg-primary-foreground/60'
              }`}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
