'use client'

import { useRef, useCallback, useState } from 'react'
import type { Billing } from '@/lib/pricingMatrix'

interface Props {
  onChange: (billing: Billing) => void
}

export default function BillingToggle({ onChange }: Props) {
  const [active, setActive] = useState<'monthly' | 'annual'>('monthly')
  const pillRef = useRef<HTMLDivElement>(null)
  const monthlyBtnRef = useRef<HTMLButtonElement>(null)
  const annualBtnRef = useRef<HTMLButtonElement>(null)

  const handleClick = useCallback((value: 'monthly' | 'annual') => {
    setActive(value)
    
    // Update pill position via DOM
    if (pillRef.current && monthlyBtnRef.current && annualBtnRef.current) {
      const activeBtn = value === 'monthly' ? monthlyBtnRef.current : annualBtnRef.current
      pillRef.current.style.width = `${activeBtn.offsetWidth}px`
      pillRef.current.style.transform = `translateX(${value === 'monthly' ? 0 : monthlyBtnRef.current.offsetWidth}px)`
    }
    
    onChange(value)
  }, [onChange])

  // Initialize pill position after mount
  const pillInitRef = useCallback((el: HTMLDivElement | null) => {
    if (el && monthlyBtnRef.current) {
      // Use requestAnimationFrame to ensure measurements are ready
      requestAnimationFrame(() => {
        if (monthlyBtnRef.current) {
          el.style.width = `${monthlyBtnRef.current.offsetWidth}px`
          el.style.transform = 'translateX(0px)'
        }
      })
    }
    (pillRef as React.MutableRefObject<HTMLDivElement | null>).current = el
  }, [])

  return (
    <div className="billing-toggle" role="radiogroup" aria-label="Billing period">
      <div
        className="billing-toggle__pill"
        ref={pillInitRef}
        aria-hidden="true"
      />
      <button
        ref={monthlyBtnRef}
        type="button"
        className={`billing-toggle__option ${active === 'monthly' ? 'billing-toggle__option--active' : ''}`}
        role="radio"
        aria-checked={active === 'monthly'}
        onClick={() => handleClick('monthly')}
      >
        Monthly
      </button>
      <button
        ref={annualBtnRef}
        type="button"
        className={`billing-toggle__option ${active === 'annual' ? 'billing-toggle__option--active' : ''}`}
        role="radio"
        aria-checked={active === 'annual'}
        onClick={() => handleClick('annual')}
      >
        Annual
        <span className="billing-toggle__badge">Save 20%</span>
      </button>
    </div>
  )
}
