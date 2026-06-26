'use client'

import { useRef, useCallback, useEffect } from 'react'
import type { Currency } from '@/lib/pricingMatrix'
import { CURRENCY_SYMBOLS } from '@/lib/pricingMatrix'
import SvgIcon from '@/components/ui/SvgIcon'

interface Props {
  onChange: (currency: Currency) => void
}

const CURRENCIES: Currency[] = ['USD', 'EUR', 'INR']

export default function CurrencyToggle({ onChange }: Props) {
  const currencyRef = useRef<Currency>('USD')
  const isOpenRef = useRef(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const triggerLabelRef = useRef<HTMLSpanElement>(null)
  const chevronRef = useRef<HTMLSpanElement>(null)

  const toggleMenu = useCallback(() => {
    isOpenRef.current = !isOpenRef.current
    menuRef.current?.classList.toggle('currency-dropdown__menu--open', isOpenRef.current)

    // Swap chevron icon direction
    if (chevronRef.current) {
      const svg = chevronRef.current.querySelector('svg')
      if (svg) {
        // Rotate instead of swapping
        svg.style.transition = 'transform 200ms ease-out'
        svg.style.transform = isOpenRef.current ? 'rotate(180deg)' : 'rotate(0deg)'
      }
    }
  }, [])

  const selectCurrency = useCallback((currency: Currency) => {
    currencyRef.current = currency
    isOpenRef.current = false
    menuRef.current?.classList.remove('currency-dropdown__menu--open')

    // Update trigger label via DOM
    if (triggerLabelRef.current) {
      triggerLabelRef.current.textContent = `${CURRENCY_SYMBOLS[currency]} ${currency}`
    }

    // Reset chevron
    if (chevronRef.current) {
      const svg = chevronRef.current.querySelector('svg')
      if (svg) {
        svg.style.transform = 'rotate(0deg)'
      }
    }

    // Update active states in dropdown
    const options = menuRef.current?.querySelectorAll('.currency-dropdown__option')
    options?.forEach(opt => {
      const optCurrency = opt.getAttribute('data-currency')
      opt.classList.toggle('currency-dropdown__option--active', optCurrency === currency)
    })

    onChange(currency)
  }, [onChange])

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        isOpenRef.current &&
        menuRef.current &&
        triggerRef.current &&
        !menuRef.current.contains(target) &&
        !triggerRef.current.contains(target)
      ) {
        isOpenRef.current = false
        menuRef.current.classList.remove('currency-dropdown__menu--open')
        if (chevronRef.current) {
          const svg = chevronRef.current.querySelector('svg')
          if (svg) svg.style.transform = 'rotate(0deg)'
        }
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <div className="currency-dropdown">
      <button
        ref={triggerRef}
        type="button"
        className="currency-dropdown__trigger"
        onClick={toggleMenu}
        aria-haspopup="listbox"
        aria-expanded="false"
        aria-label="Select currency"
      >
        <span ref={triggerLabelRef}>$ USD</span>
        <span ref={chevronRef}>
          <SvgIcon name="chevron-down" size={14} />
        </span>
      </button>
      <div
        ref={menuRef}
        className="currency-dropdown__menu"
        role="listbox"
        aria-label="Available currencies"
      >
        {CURRENCIES.map(currency => (
          <button
            key={currency}
            type="button"
            className={`currency-dropdown__option ${currency === 'USD' ? 'currency-dropdown__option--active' : ''}`}
            role="option"
            aria-selected={currency === 'USD'}
            data-currency={currency}
            onClick={() => selectCurrency(currency)}
          >
            {CURRENCY_SYMBOLS[currency]} {currency}
          </button>
        ))}
      </div>
    </div>
  )
}
