'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { MessageCircle, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { shop, whatsappLink, type Product } from '@/lib/shop-data'

const MIN_ZOOM = 1
const MAX_ZOOM = 3
const ZOOM_STEP = 0.25

const clampZoom = (value: number) => Math.min(Math.max(value, MIN_ZOOM), MAX_ZOOM)

export function ProductModal({
  product,
  onClose,
}: {
  product: Product | null
  onClose: () => void
}) {
  const [zoom, setZoom] = useState(MIN_ZOOM)

  useEffect(() => {
    if (!product) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === '+' || event.key === '=') setZoom((value) => clampZoom(value + ZOOM_STEP))
      if (event.key === '-') setZoom((value) => clampZoom(value - ZOOM_STEP))
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const adjustZoom = (amount: number) => setZoom((value) => clampZoom(value + amount))
  const orderMessage = `Hello ${shop.name}, I would like to order ${product.name}.`

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3 md:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">{product.category}</p>
            <h2 id="product-modal-title" className="font-display text-lg font-semibold text-foreground">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product preview"
            autoFocus
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1 overflow-auto bg-muted/40">
          <div className="flex min-h-[50vh] items-center justify-center p-6 md:p-10">
            <Image
              src={product.image}
              alt={product.name}
              width={1200}
              height={900}
              quality={85}
              className="max-h-[62vh] w-auto max-w-full object-contain transition-transform duration-200"
              style={{ transform: `scale(${zoom})` }}
              sizes="(max-width: 768px) 92vw, 900px"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 md:px-6">
          <p className="min-w-0 text-sm text-muted-foreground">{product.description}</p>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => adjustZoom(-ZOOM_STEP)}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(MIN_ZOOM)}
              aria-label="Reset zoom"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => adjustZoom(ZOOM_STEP)}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <span className="ml-1 w-10 text-right text-xs text-muted-foreground">{Math.round(zoom * 100)}%</span>
          </div>
          <Button size="sm" className="rounded-full px-4" asChild>
            <a href={whatsappLink(orderMessage)} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
