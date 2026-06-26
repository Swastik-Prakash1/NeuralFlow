// /lib/pricingMatrix.ts
// ZERO hardcoded values in UI. ALL values derive from this matrix.

export type Tier = 'starter' | 'pro' | 'enterprise'
export type Currency = 'INR' | 'USD' | 'EUR'
export type Billing = 'monthly' | 'annual'

export interface TierConfig {
  baseINR: number
  baseUSD: number
  baseEUR: number
  label: string
  description: string
  features: string[]
  highlighted: boolean
}

export const PRICING_MATRIX: Record<Tier, TierConfig> = {
  starter: {
    baseINR: 999,
    baseUSD: 12,
    baseEUR: 11,
    label: 'Starter',
    description: 'For indie builders and early-stage startups.',
    features: [
      '5 Automation Pipelines',
      '10GB Data Processing',
      'Basic Analytics',
      'Community Support',
      'API Access (1000 calls/mo)',
    ],
    highlighted: false,
  },
  pro: {
    baseINR: 2999,
    baseUSD: 36,
    baseEUR: 33,
    label: 'Pro',
    description: 'For scaling teams that need serious automation power.',
    features: [
      'Unlimited Pipelines',
      '500GB Data Processing',
      'Advanced Analytics + AI Insights',
      'Priority Support (24/7)',
      'API Access (100K calls/mo)',
      'Self-Healing Pipeline Engine',
      'Multi-region deployment',
    ],
    highlighted: true,
  },
  enterprise: {
    baseINR: 7999,
    baseUSD: 96,
    baseEUR: 89,
    label: 'Enterprise',
    description: 'For organizations demanding zero-latency intelligence.',
    features: [
      'Everything in Pro',
      'Unlimited Data Processing',
      'Custom AI Model Integration',
      'Dedicated Success Manager',
      'SLA 99.99% uptime guarantee',
      'On-premise deployment option',
      'Custom API Rate Limits',
      'SOC2 Type II Compliance',
    ],
    highlighted: false,
  },
}

export const ANNUAL_DISCOUNT = 0.8 // 20% off

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
}

export const CURRENCY_KEYS: Record<Currency, keyof Pick<TierConfig, 'baseINR' | 'baseUSD' | 'baseEUR'>> = {
  INR: 'baseINR',
  USD: 'baseUSD',
  EUR: 'baseEUR',
}

export function computePrice(
  tier: Tier,
  currency: Currency,
  billing: Billing
): number {
  const config = PRICING_MATRIX[tier]
  const baseKey = CURRENCY_KEYS[currency]
  const base = config[baseKey] as number
  return billing === 'annual' ? Math.round(base * ANNUAL_DISCOUNT) : base
}
