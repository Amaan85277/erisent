import Image from 'next/image'
import { whatsappUrl } from '@/lib/contact'
import { solutions } from '@/lib/solutions'
import WhatsAppLink from '@/components/ui/WhatsAppLink'

export default function SolutionsList() {
  return (
    <>
      <section className="band sol-top">
        <h1>Our Solutions</h1>
        <p className="lead">
          Comprehensive range of electrical control panels designed for industrial applications
        </p>
      </section>

      <section className="band sols">
        {solutions.map((solution) => (
          <figure key={solution.id} id={solution.id}>
            <div className="zoom">
              <Image
                src={solution.image}
                alt={`${solution.title} - Industrial electrical control panel`}
                sizes="(max-width: 700px) 90vw, 55vw"
                className={solution.showWhole ? 'fit' : undefined}
              />
            </div>
            <figcaption>
              <h2>{solution.title}</h2>
              <p>{solution.description}</p>
              <WhatsAppLink
                className="quote"
                href={whatsappUrl({ panels: [solution.title] })}
                label={`Get a quote on WhatsApp for ${solution.title}`}
              >
                Get a quote on WhatsApp
              </WhatsAppLink>
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  )
}
