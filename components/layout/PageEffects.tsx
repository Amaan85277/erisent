'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { track } from '@/lib/track'

const REVEAL =
  '.why-photo,.why h2,.why .lead,.why li,.index h2,.index li,.preview,.ask>div,.steps li,.sols figure,.about-body .wide,.about-body p'

/** Reveals content as it scrolls into view and counts WhatsApp and call taps. */
export default function PageEffects() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = Array.from(document.querySelectorAll<HTMLElement>(REVEAL))

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        // Also reveal anything a fast scroll has already passed.
        document.querySelectorAll('.pre').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.remove('pre')
            observer.unobserve(el)
          }
        })
      },
      { rootMargin: '0px 0px -6% 0px' }
    )

    items.forEach((el) => {
      const position = Array.from(el.parentElement?.children ?? []).indexOf(el)
      el.classList.add('up')
      el.style.setProperty('--d', `${(position % 6) * 50}ms`)
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('pre')
        observer.observe(el)
      }
    })

    return () => {
      observer.disconnect()
      items.forEach((el) => el.classList.remove('up', 'pre'))
    }
  }, [pathname])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.('a')?.href ?? ''
      if (href.startsWith('https://wa.me')) track('whatsapp_tap')
      else if (href.startsWith('tel:')) track('call_tap')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
