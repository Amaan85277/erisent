import type { ReactNode } from 'react'

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  )
}

export const ArrowIcon = () => (
  <Icon>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Icon>
)

export const PhoneIcon = () => (
  <Icon>
    <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </Icon>
)

export const WhatsAppIcon = () => (
  <Icon>
    <path d="M3 21l1.4-4.6A9 9 0 1 1 7.8 19.8z" />
    <path
      d="M9 7.6l1.3 2.3-1 1.2a6.5 6.5 0 0 0 3.6 3.6l1.2-1 2.3 1.3c0 1.2-1 2-2.1 1.9A8 8 0 0 1 7.1 9.7C7 8.6 7.8 7.6 9 7.6z"
      fill="currentColor"
      stroke="none"
    />
  </Icon>
)

export const MailIcon = () => (
  <Icon>
    <path d="M3 5h18v14H3zM3 7l9 6 9-6" />
  </Icon>
)

export const PinIcon = () => (
  <Icon>
    <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </Icon>
)
