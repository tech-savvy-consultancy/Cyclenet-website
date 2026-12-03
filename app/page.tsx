import { SiteHeader } from '@/components/shop/site-header'
import { HeroSection } from '@/components/shop/hero-section'
import { ProductCarousel } from '@/components/shop/product-carousel'
import { HowItWorks } from '@/components/shop/how-it-works'
import { DiscountBanners } from '@/components/shop/discount-banners'
import { ProductCatalog } from '@/components/shop/product-catalog'
import { ContactSection } from '@/components/shop/contact-section'
import { SiteFooter } from '@/components/shop/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <section aria-label="Highlights" className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <ProductCarousel />
          </div>
        </section>
        <HowItWorks />
        <DiscountBanners />
        <ProductCatalog />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
