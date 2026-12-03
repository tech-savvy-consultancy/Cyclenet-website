'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card } from '@/components/ui/card'
import { productFilters, products, type Product, type ProductFilter } from '@/lib/shop-data'
import { AnimatedSection } from './animated-section'
import { ProductModal } from './product-modal'

export function ProductCatalog() {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('All')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const visibleProducts =
    activeFilter === 'All' ? products : products.filter((product) => product.category === activeFilter)

  return (
    <section id="products" className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our shelves</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Everyday favourites, ready to send home
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground text-balance">
            Select any product to see it up close and zoom in on the label.
          </p>
        </AnimatedSection>

        <div role="group" aria-label="Filter products by category" className="mb-10 flex flex-wrap justify-center gap-2">
          {productFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:bg-muted'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <Card
              key={product.name}
              role="button"
              tabIndex={0}
              aria-label={`View ${product.name}`}
              onClick={() => setSelectedProduct(product)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setSelectedProduct(product)
                }
              }}
              className="group cursor-zoom-in gap-0 overflow-hidden bg-card py-0 transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  loading="lazy"
                  quality={70}
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                />
              </div>
              <div className="space-y-1 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">{product.category}</p>
                <h3 className="font-medium text-foreground transition-colors group-hover:text-primary">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">{product.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <ProductModal key={selectedProduct?.name} product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  )
}
