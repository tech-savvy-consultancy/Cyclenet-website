import Image from 'next/image'
import { shop } from '@/lib/shop-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <div className="flex items-center gap-2">
          <Image src="/brand/logo.png" alt="" width={28} height={28} className="h-7 w-7" />
          <span className="font-display font-semibold tracking-tight text-foreground">{shop.name}</span>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {shop.name}. Groceries for families, wherever they are.
        </p>
      </div>
    </footer>
  )
}
