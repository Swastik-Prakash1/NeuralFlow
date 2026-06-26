'use client'

import { useRef, useEffect } from 'react'
import type { Feature } from '@/lib/features'
import SvgIcon from '@/components/ui/SvgIcon'

interface Props {
  features: Feature[]
  activeIndex: number | null
  onToggle: (index: number) => void
}

export default function AccordionList({ features, activeIndex, onToggle }: Props) {
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    panelRefs.current.forEach((panel, i) => {
      if (!panel) return
      const isOpen = i === activeIndex
      const targetHeight = isOpen ? panel.scrollHeight : 0

      panel.animate(
        [{ height: `${panel.offsetHeight}px` }, { height: `${targetHeight}px` }],
        {
          duration: 350,
          easing: 'ease-in-out',
          fill: 'forwards',
        }
      )
    })
  }, [activeIndex])

  return (
    <div className="accordion-list" role="list">
      {features.map((feature, i) => {
        const isOpen = i === activeIndex
        return (
          <article
            key={feature.id}
            className={`accordion-item ${isOpen ? 'accordion-item--open' : ''}`}
            role="listitem"
          >
            <button
              className="accordion-trigger"
              onClick={() => onToggle(i)}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${feature.id}`}
              id={`accordion-header-${feature.id}`}
              type="button"
            >
              <span className="accordion-icon-wrap">
                <SvgIcon name={feature.icon} size={20} />
              </span>
              <span className="accordion-title">{feature.title}</span>
              <span className="accordion-subtitle">{feature.subtitle}</span>
              <span className="accordion-chevron" aria-hidden="true">
                {isOpen ? (
                  <SvgIcon name="chevron-up-solid" size={16} />
                ) : (
                  <SvgIcon name="chevron-down" size={16} />
                )}
              </span>
            </button>

            <div
              ref={(el) => { panelRefs.current[i] = el }}
              id={`accordion-panel-${feature.id}`}
              role="region"
              aria-labelledby={`accordion-header-${feature.id}`}
              className="accordion-panel"
              style={{ height: isOpen ? 'auto' : 0, overflow: 'hidden' }}
            >
              <div className="accordion-content">
                <p>{feature.description}</p>
                <div className="feature-stat">{feature.stat}</div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
