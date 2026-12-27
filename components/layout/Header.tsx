'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { contact } from '@/lib/contact'
import { PhoneIcon } from '@/components/ui/Icons'
import WhatsAppLink from '@/components/ui/WhatsAppLink'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <div className="bar">
        <Link className="brand" href="/" onClick={() => setIsMenuOpen(false)}>
          Erisent Electro Controls
        </Link>

        <nav id="main-nav" className={isMenuOpen ? 'site-nav open' : 'site-nav'} aria-label="Main">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a className="tel" href={contact.phoneHref} aria-label={`Call ${contact.phone}`}>
          <PhoneIcon />
          <span>{contact.phone}</span>
        </a>
        <WhatsAppLink className="wa wa-top" label="WhatsApp" />

        <button
          ref={menuButton}
          className="menu-btn"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
        >
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d={isMenuOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>
      </div>
    </header>
  )
}
