'use client'

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { contact, whatsappDigits, whatsappUrl } from '@/lib/contact'
import { solutions } from '@/lib/solutions'
import { track } from '@/lib/track'
import { ArrowIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons'
import WhatsAppLink from '@/components/ui/WhatsAppLink'

const NOT_SURE = 'Not sure'
const panelOptions = [...solutions.map((solution) => solution.title), NOT_SURE]
const emptyForm = { name: '', phone: '', email: '', message: '' }

type Status = 'idle' | 'sending' | 'success' | 'error'
type CheckedField = 'name' | 'phone' | 'email'

export default function ContactForm() {
  const [formData, setFormData] = useState(emptyForm)
  const [panels, setPanels] = useState<string[]>([])
  const [errors, setErrors] = useState<Partial<Record<CheckedField, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const notSure = panels.includes(NOT_SURE)
  const chatUrl = whatsappUrl({
    panels: panels.filter((panel) => panel !== NOT_SURE),
    notSure,
    message: formData.message,
  })

  const errorFor = (field: HTMLInputElement) => {
    if (field.checkValidity()) return ''
    if (field.name === 'phone' && field.value.trim()) {
      return 'Please enter a phone number with at least 10 digits.'
    }
    return field.validationMessage
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target
    setFormData((current) => ({ ...current, [field.name]: field.value }))
    if (field instanceof HTMLInputElement && errors[field.name as CheckedField]) {
      setErrors((current) => ({ ...current, [field.name]: errorFor(field) }))
    }
  }

  // "Not sure" and the named panels exclude each other
  const togglePanel = (panel: string) => {
    setPanels((current) => {
      if (current.includes(panel)) return current.filter((item) => item !== panel)
      if (panel === NOT_SURE) return [NOT_SURE]
      return panelOptions.filter(
        (item) => item !== NOT_SURE && (item === panel || current.includes(item))
      )
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return

    const fields = Array.from(
      formRef.current?.querySelectorAll<HTMLInputElement>('input.field') ?? []
    )
    setErrors(Object.fromEntries(fields.map((field) => [field.name, errorFor(field)])))
    const firstInvalid = fields.find((field) => !field.checkValidity())
    if (firstInvalid) {
      setStatus('idle')
      firstInvalid.focus()
      return
    }

    setStatus('sending')

    try {
      // Set as environment variables
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'your_service_id'
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'your_template_id'
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'your_public_key'

      const name = formData.name.trim()
      const email = formData.email.trim()

      // These names must match the variables in the EmailJS template
      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          phone: formData.phone.trim(),
          email,
          message: formData.message.trim(),
          panels: panels.join(', '),
          whatsapp: whatsappDigits(formData.phone),
          // Email is optional, so Reply-To always needs a valid address to fall back on
          reply_to: email || contact.email,
        },
        publicKey
      )

      track('form_send')
      setStatus('success')
      setFormData(emptyForm)
      setPanels([])
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus('error')
    }
  }

  const fieldProps = (name: CheckedField) => ({
    id: name,
    name,
    className: 'field',
    value: formData[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': `${name}-err`,
  })

  return (
    <section className="contact">
      <div className="contact-info">
        <h1>Get in Touch</h1>
        <ul>
          <li>
            <a className="row" href={contact.phoneHref}>
              <PhoneIcon />
              {contact.phone}
            </a>
          </li>
          <li>
            <WhatsAppLink className="row wa" href={chatUrl}>
              WhatsApp
            </WhatsAppLink>
          </li>
          <li>
            <a className="row" href={`mailto:${contact.email}`}>
              <MailIcon />
              {contact.email}
            </a>
          </li>
          <li>
            <span className="row">
              <PinIcon />
              {contact.address}
            </span>
          </li>
        </ul>
      </div>

      <form ref={formRef} className="quote-form" onSubmit={handleSubmit} noValidate>
        <div className="full">
          <label htmlFor="name">
            Name <b aria-hidden="true">*</b>
          </label>
          <input
            {...fieldProps('name')}
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
          />
          <p className="err" id="name-err">
            {errors.name}
          </p>
        </div>

        <div>
          <label htmlFor="phone">
            Phone <b aria-hidden="true">*</b>
          </label>
          <input
            {...fieldProps('phone')}
            type="tel"
            autoComplete="tel"
            required
            pattern="(\D*\d){10,15}\D*"
            placeholder="+91 XXX XXX XXXX"
          />
          <p className="err" id="phone-err">
            {errors.phone}
          </p>
        </div>

        <div>
          <label htmlFor="email">Email (Optional)</label>
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            placeholder="your.email@example.com"
          />
          <p className="err" id="email-err">
            {errors.email}
          </p>
        </div>

        <div className="full">
          <label htmlFor="message">Message (Optional)</label>
          <textarea
            id="message"
            name="message"
            className="field"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your requirements..."
          />
        </div>

        <fieldset className="full">
          <legend>Which panels do you need? (Optional)</legend>
          <div className="tags">
            {panelOptions.map((panel) => (
              <label key={panel} className="tag">
                <input
                  type="checkbox"
                  checked={panels.includes(panel)}
                  onChange={() => togglePanel(panel)}
                />
                {panel}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="full send">
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? (
              'Sending...'
            ) : (
              <>
                Send Message
                <ArrowIcon />
              </>
            )}
          </button>
          <WhatsAppLink href={chatUrl}>WhatsApp</WhatsAppLink>
        </div>

        <div className="full" role="status">
          {status === 'success' && (
            <p className="form-status sent">
              Message sent successfully! We&apos;ll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status failed">
              Failed to send message. Please try again or contact us directly via phone or email.
            </p>
          )}
        </div>
      </form>
    </section>
  )
}
