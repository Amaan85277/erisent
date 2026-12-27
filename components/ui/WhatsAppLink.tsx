import type { ReactNode } from 'react'
import { whatsappUrl } from '@/lib/contact'
import { WhatsAppIcon } from './Icons'

interface WhatsAppLinkProps {
  className?: string
  href?: string
  label?: string
  children?: ReactNode
}

export default function WhatsAppLink({
  className = 'wa chat',
  href = whatsappUrl(),
  label,
  children,
}: WhatsAppLinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener" aria-label={label}>
      <WhatsAppIcon />
      {children}
    </a>
  )
}
