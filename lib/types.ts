// /lib/types.ts
// Re-export types for convenience
export type { Tier, Currency, Billing, TierConfig } from './pricingMatrix'
export type { Feature } from './features'

export interface Testimonial {
  id: number
  quote: string
  name: string
  role: string
  company: string
  initial: string
}

export interface NavLink {
  label: string
  href: string
}

export interface FooterColumn {
  title: string
  links: { label: string; href: string; external?: boolean }[]
}
