'use client'

import { useRef, useCallback, useEffect } from 'react'
import { PRICING_MATRIX, CURRENCY_SYMBOLS, computePrice } from '@/lib/pricingMatrix'
import type { Currency, Billing, Tier } from '@/lib/pricingMatrix'
import PricingCard from './PricingCard'
import BillingToggle from './BillingToggle'
import CurrencyToggle from './CurrencyToggle'

export default function PricingSection() {
  // ⚠️ STATE LIVES IN REFS — NEVER useState for currency/billing
  const currencyRef = useRef<Currency>('USD')
  const billingRef = useRef<Billing>('monthly')

  // Direct DOM update function — bypasses React reconciler entirely
  const updatePriceNodes = useCallback(() => {
    const currency = currencyRef.current
    const billing = billingRef.current
    const symbol = CURRENCY_SYMBOLS[currency]

    const priceNodes = document.querySelectorAll<HTMLElement>('[data-price-node]')
    priceNodes.forEach(node => {
      const tier = node.dataset.tier as Tier
      const price = computePrice(tier, currency, billing)
      node.textContent = `${symbol}${price.toLocaleString()}`
    })

    const periodNodes = document.querySelectorAll<HTMLElement>('[data-period-node]')
    periodNodes.forEach(node => {
      node.textContent = billing === 'annual' ? '/mo, billed annually' : '/month'
    })

    const savingsNodes = document.querySelectorAll<HTMLElement>('[data-savings-node]')
    savingsNodes.forEach(node => {
      node.style.opacity = billing === 'annual' ? '1' : '0'
      node.setAttribute('aria-hidden', billing === 'annual' ? 'false' : 'true')
    })
  }, [])

  const handleCurrencyChange = useCallback((currency: Currency) => {
    currencyRef.current = currency
    updatePriceNodes()
  }, [updatePriceNodes])

  const handleBillingChange = useCallback((billing: Billing) => {
    billingRef.current = billing
    updatePriceNodes()
  }, [updatePriceNodes])

  // Set initial values on mount
  useEffect(() => {
    updatePriceNodes()
  }, [updatePriceNodes])

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="pricing-section">
      <header className="section-header">
        <p className="section-eyebrow">SIMPLE PRICING</p>
        <h2 id="pricing-heading" className="section-title">
          Invest in automation. Watch it pay back.
        </h2>
        <p className="section-subtitle">
          Transparent pricing that scales with you. No hidden fees. Cancel anytime.
        </p>
      </header>

      <div className="pricing-controls">
        <BillingToggle onChange={handleBillingChange} />
        <CurrencyToggle onChange={handleCurrencyChange} />
      </div>

      <div className="pricing-grid" role="list" aria-label="Pricing tiers">
        {(Object.keys(PRICING_MATRIX) as Tier[]).map(tier => (
          <PricingCard
            key={tier}
            tier={tier}
            config={PRICING_MATRIX[tier]}
            initialCurrency="USD"
            initialBilling="monthly"
          />
        ))}
      </div>
    </section>
  )
}
