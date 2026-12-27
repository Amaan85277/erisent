import { whatsappUrl } from '@/lib/contact'
import { SOLUTION_PHOTO_SIZES } from '@/lib/photoSizes'
import { solutions } from '@/lib/solutions'
import Photo from '@/components/ui/Photo'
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
        {solutions.map((solution, i) => (
          <figure key={solution.id} id={solution.id}>
            <div className="zoom">
              <Photo
                name={solution.photo}
                alt={`${solution.title} - Industrial electrical control panel`}
                priority={i < 2}
                sizes={SOLUTION_PHOTO_SIZES}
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
