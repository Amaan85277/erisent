/** Company contact details: change them here and the whole site follows. */
export const contact = {
  phone: '+91 9899027881',
  phoneHref: 'tel:+919899027881',
  email: 'sales@erisent.com',
  whatsappNumber: '919899027881',
  address: 'Workshop: Nangloi, New Delhi',
} as const

interface EnquiryDetails {
  panels?: string[]
  notSure?: boolean
  message?: string
}

/** WhatsApp click-to-chat link with the enquiry already written out. */
export function whatsappUrl({ panels = [], notSure = false, message = '' }: EnquiryDetails = {}) {
  const note = message.trim()
  const text =
    'Hello Erisent, I need a quotation' +
    (panels.length ? ` for: ${panels.join(', ')}` : '') +
    '.' +
    (notSure ? ' I am not sure which panel I need.' : '') +
    (note ? `\n\n${note}` : '')

  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`
}

/** Digits WhatsApp needs to open a chat with a customer; Indian numbers get the 91 prefix. */
export function whatsappDigits(phone: string) {
  const digits = phone.replace(/\D/g, '').replace(/^0+/, '')
  return digits.length === 10 ? `91${digits}` : digits
}
