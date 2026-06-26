'use client'

import { useRef, useCallback } from 'react'
import SvgIcon from '@/components/ui/SvgIcon'

const TESTIMONIALS = [
  {
    id: 0,
    quote:
      'NeuralFlow replaced our entire 8-person data ops team. We went from 6-hour pipeline recovery to automatic rerouting in under 200ms. The ROI was obvious within the first month.',
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'ScaleStack',
    initial: 'S',
  },
  {
    id: 1,
    quote:
      'We evaluated every iPaaS on the market. NeuralFlow was the only platform that could handle our 50TB daily throughput without a single dropped record. Their self-healing engine is genuinely best-in-class.',
    name: 'Marcus Rodriguez',
    role: 'Chief Data Officer',
    company: 'FinVault',
    initial: 'M',
  },
  {
    id: 2,
    quote:
      'The predictive analytics caught a revenue anomaly that would have cost us $340K. We now treat NeuralFlow as critical infrastructure — it runs alongside our core database.',
    name: 'Priya Kapoor',
    role: 'Head of Data Science',
    company: 'RetailEdge',
    initial: 'P',
  },
]

export default function TestimonialSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)

  const slide = useCallback((direction: 'prev' | 'next') => {
    if (!trackRef.current) return
    const cards = trackRef.current.children
    if (!cards.length) return

    const cardWidth = (cards[0] as HTMLElement).offsetWidth + 24 // gap
    const maxIndex = Math.max(0, cards.length - (window.innerWidth > 900 ? 3 : 1))

    if (direction === 'next') {
      indexRef.current = Math.min(indexRef.current + 1, maxIndex)
    } else {
      indexRef.current = Math.max(indexRef.current - 1, 0)
    }

    trackRef.current.style.transition = 'transform 400ms ease-in-out'
    trackRef.current.style.transform = `translateX(-${indexRef.current * cardWidth}px)`
  }, [])

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="testimonials-section"
    >
      <header className="section-header">
        <p className="section-eyebrow">SOCIAL PROOF</p>
        <h2 id="testimonials-heading" className="section-title">
          Trusted by teams that move fast
        </h2>
        <p className="section-subtitle">
          From startups to enterprises, data teams rely on NeuralFlow to keep their pipelines running.
        </p>
      </header>

      <div className="testimonials-wrapper">
        <div className="testimonials-track" ref={trackRef} role="list" aria-label="Customer testimonials">
          {TESTIMONIALS.map(testimonial => (
            <article
              key={testimonial.id}
              className="testimonial-card"
              role="listitem"
            >
              <blockquote className="testimonial-card__quote">
                {testimonial.quote}
              </blockquote>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {testimonial.initial}
                </div>
                <div className="testimonial-card__info">
                  <span className="testimonial-card__name">{testimonial.name}</span>
                  <span className="testimonial-card__company">
                    {testimonial.role}, {testimonial.company}
                  </span>
                </div>
              </div>
              <a
                href="#"
                className="testimonial-card__link"
                aria-label={`View ${testimonial.company} case study`}
              >
                <SvgIcon name="link" size={14} />
                View case study
              </a>
            </article>
          ))}
        </div>

        <div className="testimonials-nav" aria-label="Testimonial navigation">
          <button
            type="button"
            className="testimonials-nav__btn"
            onClick={() => slide('prev')}
            aria-label="Previous testimonial"
          >
            <SvgIcon name="chevron-left" size={20} />
          </button>
          <button
            type="button"
            className="testimonials-nav__btn"
            onClick={() => slide('next')}
            aria-label="Next testimonial"
          >
            <SvgIcon name="chevron-right" size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
