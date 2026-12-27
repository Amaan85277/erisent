import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ui/Icons'
import WhatsAppLink from '@/components/ui/WhatsAppLink'

const steps = [
  {
    title: 'Send your requirement',
    description: 'A drawing, a load list or just a short note, on WhatsApp or through our form.',
    style: { '--c': 'var(--phase-r)' },
  },
  {
    title: 'Get a quotation',
    description: 'We prepare a quotation tailored to your specific requirements.',
    style: { '--c': 'var(--phase-y)', '--n': 'var(--ink)' },
  },
  {
    title: 'We build and deliver',
    description:
      'Our team works with you from the initial design phase through installation and beyond.',
    style: { '--c': 'var(--action)' },
  },
]

/** Closing section shared by Home, About and Solutions. */
export default function NextSteps({ shaded = false }: { shaded?: boolean }) {
  return (
    <section className={shaded ? 'band ask shade' : 'band ask'}>
      <div>
        <h2>Tell us about your requirements</h2>
        <div className="send">
          <Link className="btn" href="/contact">
            Get a Quote
            <ArrowIcon />
          </Link>
          <WhatsAppLink>WhatsApp</WhatsAppLink>
        </div>
      </div>
      <ol className="steps">
        {steps.map((step, i) => (
          <li key={step.title} style={step.style as CSSProperties}>
            <b aria-hidden="true">{i + 1}</b>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
