'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import SvgIcon from '@/components/ui/SvgIcon'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#' },
  { label: 'Blog', href: '#' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobile = useCallback(() => {
    setMobileOpen(prev => !prev)
  }, [])

  const closeMobile = useCallback(() => {
    setMobileOpen(false)
  }, [])

  const toggleSearch = useCallback(() => {
    setSearchOpen(prev => {
      const next = !prev
      if (next) {
        setTimeout(() => searchInputRef.current?.focus(), 100)
      }
      return next
    })
  }, [])

  const closeSearch = useCallback(() => {
    setSearchOpen(false)
  }, [])

  // Close search on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSearch()
        closeMobile()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [closeSearch, closeMobile])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Main navigation">
        <a href="#" className="navbar__logo" aria-label="NeuralFlow home">
          <span className="navbar__logo-icon">
            <SvgIcon name="cube-16-solid" size={28} />
          </span>
          NeuralFlow
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <a href={link.href} className="navbar__link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button
            className="navbar__search-btn"
            onClick={toggleSearch}
            aria-label="Open search"
            type="button"
          >
            <SvgIcon name="search" size={20} />
          </button>
          <a href="#pricing" className="btn-primary btn-small" style={{ display: 'none' }} id="nav-cta-desktop">
            Start Free Trial
          </a>
          {/* Desktop CTA shown via CSS */}
          <a href="#pricing" className="btn-primary btn-small hidden md:inline-flex">
            Start Free Trial
          </a>
          <button
            className="navbar__hamburger"
            onClick={toggleMobile}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            type="button"
          >
            {mobileOpen ? (
              <SvgIcon name="x-mark" size={28} />
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile nav overlay */}
      <div
        className={`mobile-nav-overlay ${mobileOpen ? 'mobile-nav-overlay--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <button
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          className="mobile-nav-close"
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', cursor: 'pointer' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
            <path fill="none" stroke="#F1F6F4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        {NAV_LINKS.map(link => (
          <a
            key={link.label}
            href={link.href}
            className="mobile-nav-overlay__link"
            onClick={closeMobile}
          >
            {link.label}
          </a>
        ))}
        <a href="#pricing" className="btn-primary" onClick={closeMobile}>
          Start Free Trial
        </a>
      </div>

      {/* Search overlay */}
      <div
        className={`search-overlay ${searchOpen ? 'search-overlay--open' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeSearch()
        }}
        aria-hidden={!searchOpen}
        role="dialog"
        aria-label="Search NeuralFlow"
      >
        <input
          ref={searchInputRef}
          type="search"
          className="search-overlay__input"
          placeholder="Search documentation, features, pricing..."
          aria-label="Search"
        />
      </div>
    </>
  )
}
