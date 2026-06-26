import { computePrice, CURRENCY_SYMBOLS, PRICING_MATRIX } from '@/lib/pricingMatrix'
import type { Tier, Currency, Billing } from '@/lib/pricingMatrix'
import SvgIcon from '@/components/ui/SvgIcon'

interface Props {
  tier: Tier
  config: (typeof PRICING_MATRIX)[Tier]
  initialCurrency: Currency
  initialBilling: Billing
}

export default function PricingCard({ tier, config, initialCurrency, initialBilling }: Props) {
  const initialPrice = computePrice(tier, initialCurrency, initialBilling)
  const symbol = CURRENCY_SYMBOLS[initialCurrency]

  return (
    <article
      role="listitem"
      aria-label={`${config.label} pricing tier`}
      className={`pricing-card ${config.highlighted ? 'pricing-card--highlighted' : ''}`}
    >
      {config.highlighted && (
        <div className="pricing-card__popular">Most Popular</div>
      )}

      <header>
        <h3 className="pricing-card__tier">{config.label}</h3>
        <p className="pricing-card__description">{config.description}</p>
      </header>

      <div className="price-display" aria-live="polite" aria-atomic="true" aria-label={`Price for ${config.label} plan`}>
        <span
          className="price-amount"
          data-price-node=""
          data-tier={tier}
        >
          {symbol}{initialPrice.toLocaleString()}
        </span>
        <span
          className="price-period"
          data-period-node=""
        >
          /month
        </span>
      </div>

      <div
        className="savings-badge"
        data-savings-node=""
        style={{ opacity: 0, transition: 'opacity 150ms ease-out' }}
        aria-hidden="true"
      >
        Save 20% annually
      </div>

      <ul className="pricing-card__features" aria-label={`${config.label} features`}>
        {config.features.map(feature => (
          <li key={feature} className="pricing-card__feature">
            {feature}
          </li>
        ))}
      </ul>

      {/* chart-pie icon used for feature comparison indicator */}
      {config.highlighted && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
          <SvgIcon name="chart-pie" size={14} className="text-forsythia opacity-60" />
          <span style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '0.75rem',
            color: 'var(--color-forsythia)',
            opacity: 0.6
          }}>
            Most chosen by scaling teams
          </span>
        </div>
      )}

      <a
        href="#contact"
        className={`cta-btn ${config.highlighted ? 'cta-btn--primary' : 'cta-btn--secondary'}`}
        aria-label={`Get started with ${config.label} plan`}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
      >
        Get Started
        <SvgIcon name="chevron-right" size={16} />
      </a>
    </article>
  )
}
