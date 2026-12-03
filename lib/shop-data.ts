export const shop = {
  name: 'Vulindlela Supermark',
  phoneDisplay: '+263 773 432 848',
  email: 'SaJunior@vulidlela.co.zw',
  address: ['Vulindlela', 'Tshabalala', 'Bulawayo'],
  whatsappNumber: '263773432848',
} as const

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${shop.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const navLinks = [
  { label: 'Shop', href: '#products' },
  { label: 'Offers', href: '#offers' },
  { label: 'How it works', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const productCategories = ['Drinks & Breakfast', 'Staples', 'Kitchen Essentials'] as const
export type ProductCategory = (typeof productCategories)[number]

export const productFilters = ['All', ...productCategories] as const
export type ProductFilter = (typeof productFilters)[number]

export type Product = {
  name: string
  description: string
  category: ProductCategory
  image: string
}

export const products: Product[] = [
  {
    name: 'Mazoe Orange Cordial',
    description: 'Concentrate for a family favourite drink',
    category: 'Drinks & Breakfast',
    image: '/grocery/mazoe.png',
  },
  {
    name: 'Cerevita Malted Cereal',
    description: 'Malted cereal drink for breakfast',
    category: 'Drinks & Breakfast',
    image: '/grocery/cerevita.png',
  },
  {
    name: 'Rice 10 kg',
    description: 'Long grain white rice in a 10 kg bag',
    category: 'Staples',
    image: '/grocery/rice.png',
  },
  {
    name: 'Roller Mealie Meal 10 kg',
    description: 'Maize meal for sadza, 10 kg bag',
    category: 'Staples',
    image: '/grocery/mealie-meal.png',
  },
  {
    name: 'Cooking Oil 2 L',
    description: 'Everyday cooking oil, 2 litre bottle',
    category: 'Kitchen Essentials',
    image: '/grocery/cooking-oil.png',
  },
  {
    name: 'Sugar 2 kg',
    description: 'White sugar in a 2 kg bag',
    category: 'Kitchen Essentials',
    image: '/grocery/sugar.png',
  },
]

export type Tone = 'primary' | 'gold' | 'sale'

export type Offer = {
  badge: string
  eyebrow: string
  title: string
  description: string
  cta: { label: string; href: string }
  tone: Tone
}

export const offers: Offer[] = [
  {
    badge: '15% OFF',
    eyebrow: 'Family hampers',
    title: 'Fill a hamper for home',
    description:
      'Mixed hampers of staples, drinks and breakfast favourites, packed for the people you love.',
    cta: { label: 'Order a hamper', href: '#contact' },
    tone: 'primary',
  },
  {
    badge: '10% OFF',
    eyebrow: 'Bulk staples',
    title: 'Rice and mealie meal by the 10 kg',
    description:
      'Stock up on the staples that matter most. Ask us about bulk pricing on rice and roller meal.',
    cta: { label: 'Shop staples', href: '#products' },
    tone: 'gold',
  },
  {
    badge: 'BUNDLE',
    eyebrow: 'Breakfast bundle',
    title: 'Mazoe and Cerevita, together',
    description:
      'Pair your favourite cordial and malted cereal in one order and save on the bundle.',
    cta: { label: 'Shop breakfast', href: '#products' },
    tone: 'sale',
  },
]

export type CarouselSlide = {
  eyebrow: string
  title: string
  description: string
  image: string
  cta: { label: string; href: string }
}

export const carouselSlides: CarouselSlide[] = [
  {
    eyebrow: 'Shop from abroad',
    title: 'Groceries for home, chosen from wherever you are',
    description:
      'Pick the staples and favourites your family needs, and we take care of the rest from our shop in Bulawayo.',
    image: '/grocery/hero.png',
    cta: { label: 'Shop groceries', href: '#products' },
  },
  {
    eyebrow: 'Family hampers',
    title: 'Hampers packed with care',
    description:
      'Mixed hampers of rice, mealie meal, cooking oil, sugar and breakfast favourites, ready for your loved ones.',
    image: '/grocery/hamper.png',
    cta: { label: 'Order a hamper', href: '#contact' },
  },
  {
    eyebrow: 'Our shop',
    title: 'Trusted favourites from our shelves',
    description:
      'Cordials, cereals, staples and everyday essentials, selected for the flavours and brands families keep coming back to.',
    image: '/grocery/shelves.png',
    cta: { label: 'See offers', href: '#offers' },
  },
  {
    eyebrow: 'For families',
    title: 'Shopping for the people you love',
    description:
      'Send a message with your list and who it is for. We confirm stock and the total before anything is packed.',
    image: '/grocery/family.png',
    cta: { label: 'Get in touch', href: '#contact' },
  },
]
