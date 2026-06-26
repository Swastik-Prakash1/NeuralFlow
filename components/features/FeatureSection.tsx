'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { FEATURES } from '@/lib/features'
import BentoGrid from './BentoGrid'
import AccordionList from './AccordionList'

export default function FeatureSection() {
  const activeIndexRef = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(() => 
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  // Keep ref synced to state
  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  // Bento hover handler — updates ref immediately (no render delay)
  const handleBentoHover = useCallback((index: number | null) => {
    activeIndexRef.current = index  // sync ref FIRST
    setActiveIndex(index)           // then update state for visual
  }, [])

  // Accordion toggle handler
  const handleAccordionToggle = useCallback((index: number) => {
    const next = activeIndex === index ? null : index
    activeIndexRef.current = next
    setActiveIndex(next)
  }, [activeIndex])

  useEffect(() => {
    const handleResize = () => {
      const nowMobile = window.innerWidth < 768
      setIsMobile(prev => {
        if (prev !== nowMobile) {
          // CONTEXT LOCK: transfer the ref value (captured at resize moment)
          // setActiveIndex inside the callback ensures correct prev state
          const captured = activeIndexRef.current
          if (captured !== null) {
            setTimeout(() => setActiveIndex(captured), 0)
          }
        }
        return nowMobile
      })
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="features-section"
    >
      <header className="section-header">
        <p
          className="section-eyebrow font-jetbrains"
          aria-label="Section category"
          style={{
            color: '#FFC801',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          PLATFORM CAPABILITIES
        </p>
        <h2 id="features-heading" className="font-jetbrains">
          Intelligence built for scale
        </h2>
        <p className="section-subtitle">
          Six core engines. One unified platform. Complete data automation.
        </p>
      </header>

      {isMobile ? (
        <AccordionList
          features={FEATURES}
          activeIndex={activeIndex}
          onToggle={handleAccordionToggle}
        />
      ) : (
        <BentoGrid
          features={FEATURES}
          activeIndex={activeIndex}
          onHover={handleBentoHover}
        />
      )}
    </section>
  )
}
