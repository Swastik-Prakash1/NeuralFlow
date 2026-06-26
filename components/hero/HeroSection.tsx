'use client'

import SvgIcon from '@/components/ui/SvgIcon'

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-section">
      {/* Background glow effects */}
      <div className="hero-bg-glow hero-bg-glow--primary" aria-hidden="true" />
      <div className="hero-bg-glow hero-bg-glow--secondary" aria-hidden="true" />

      {/* Trust badge */}
      <div className="trust-badge" role="note" aria-label="Social proof">
        <SvgIcon name="arrow-trending-up" size={16} className="text-forsythia" />
        <span className="font-inter">
          Trusted by <strong>5,000+</strong> data teams
        </span>
      </div>

      {/* Headline */}
      <h1 id="hero-heading" className="hero-title">
        Automate Everything.{' '}
        <span className="hero-title-accent">Lose Nothing.</span>
      </h1>

      {/* Subheadline */}
      <p className="hero-subtitle">
        NeuralFlow&apos;s self-healing AI pipelines process your entire data stack —
        faster, cheaper, and smarter than any human team.
      </p>

      {/* CTA row */}
      <div className="hero-cta-row">
        <a href="#pricing" className="btn-primary">
          Start Free Trial
        </a>
        <a
          href="#features"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="btn-secondary"
          aria-label="Watch demo — scroll to features"
        >
          Watch Demo
          <SvgIcon name="chevron-right" size={16} />
        </a>
      </div>

      {/* Stats bar */}
      <div className="hero-stats-bar" role="list" aria-label="Key metrics">
        <div className="hero-stat" role="listitem">
          <span className="hero-stat__icon">
            <SvgIcon name="arrow-trending-up" size={24} />
          </span>
          <span className="hero-stat__value">10x Faster</span>
          <span className="hero-stat__label">Processing Speed</span>
        </div>
        <div className="hero-stat" role="listitem">
          <span className="hero-stat__icon">
            <SvgIcon name="chart-pie" size={24} />
          </span>
          <span className="hero-stat__value">99.99%</span>
          <span className="hero-stat__label">Uptime SLA</span>
        </div>
        <div className="hero-stat" role="listitem">
          <span className="hero-stat__icon">
            <SvgIcon name="cube-16-solid" size={24} />
          </span>
          <span className="hero-stat__value">$2.4M</span>
          <span className="hero-stat__label">Avg Annual Savings</span>
        </div>
      </div>
    </section>
  )
}
