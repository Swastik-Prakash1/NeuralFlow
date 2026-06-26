'use client'

import { useState, useEffect, useCallback } from 'react'
import SvgIcon from '@/components/ui/SvgIcon'

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#' },
      { label: 'Integrations', href: '#' },
      { label: 'API Reference', href: '#', external: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Documentation', href: '#', external: true },
      { label: 'SDK', href: '#', external: true },
      { label: 'Status', href: '#', external: true },
      { label: 'GitHub', href: '#', external: true },
      { label: 'Community', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'GDPR', href: '#' },
      { label: 'SOC2', href: '#', external: true },
    ],
  },
]

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <>
      <div className="footer">
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <a href="#" className="footer__brand-logo" aria-label="NeuralFlow home">
              <SvgIcon name="cube-16-solid" size={24} />
              NeuralFlow
            </a>
            <p className="footer__tagline">
              Next-generation AI-driven data automation. Build smarter pipelines that heal themselves.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map(column => (
            <div key={column.title}>
              <h4 className="footer__column-title">{column.title}</h4>
              <ul className="footer__links">
                {column.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="footer__link"
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                      {link.external && (
                        <span className="footer__link-external-icon">
                          <SvgIcon name="link-solid" size={12} />
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} NeuralFlow, Inc. All rights reserved.</span>
          <span>Made with ♥ and AI</span>
        </div>
      </div>

      <button
        type="button"
        className={`scroll-top-btn ${showScrollTop ? 'scroll-top-btn--visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top of page"
        style={{ opacity: showScrollTop ? 1 : 0, pointerEvents: showScrollTop ? 'auto' : 'none' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
          <path fill="none" stroke="#FFC801" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m4.5 15.75l7.5-7.5l7.5 7.5"/>
        </svg>
      </button>
    </>
  )
}
