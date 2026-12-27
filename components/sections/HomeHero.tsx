import Image from 'next/image'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ui/Icons'
import HeroPhrases from '@/components/ui/HeroPhrases'
import WhatsAppLink from '@/components/ui/WhatsAppLink'
import heroImage from '@/public/hero-panel.jpg'

export default function HomeHero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <div>
          <p className="hello">Welcome to Erisent Electro Controls Pvt. Ltd.</p>
          <h1>Electrical Control Panel Manufacturers</h1>
        </div>
        <HeroPhrases />
        <p className="hero-body">
          With years of expertise in electrical panel manufacturing, we specialize in designing and
          building custom control panels that meet the highest standards of quality, safety, and
          performance. Our solutions power industries across various sectors, ensuring seamless
          operations and maximum efficiency.
        </p>
        <div className="acts">
          <Link className="btn" href="/contact">
            Get a Quote
            <ArrowIcon />
          </Link>
          <WhatsAppLink>WhatsApp</WhatsAppLink>
        </div>
      </div>

      {/* Photo: Raymond Sime, Unsplash License */}
      <div className="hero-photo">
        <Image
          src={heroImage}
          alt="Industrial electrical control panel"
          fill
          priority
          sizes="(max-width: 960px) 100vw, 54vw"
        />
      </div>
    </section>
  )
}
