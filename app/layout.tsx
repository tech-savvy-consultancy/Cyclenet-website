import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' })

const siteName = 'Vulindlela Supermark'
const siteTitle = 'Vulindlela Supermark | Groceries for Home from Abroad'
const siteDescription =
  'Order groceries for your family in Zimbabwe. Mazoe, Cerevita, rice, mealie meal, cooking oil and everyday essentials from a Bulawayo grocery shop built for the diaspora.'

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName,
    images: [
      {
        url: '/brand/logo.png',
        width: 1200,
        height: 630,
        alt: `${siteName} logo`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/brand/logo.png',
    apple: '/brand/logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1e5a3c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
