import Link from 'next/link'
import { contact } from '@/lib/contact'
import { MailIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      {/* Three-phase stripes */}
      <div className="bus" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="foot">
        <div>
          <h2>Erisent Electro Controls</h2>
          <p>
            Designing and manufacturing efficient, safe, and reliable electrical control panels for
            industrial and infrastructure applications.
          </p>
        </div>

        <div>
          <h2>Quick Links</h2>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/solutions">Solutions</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>Contact</h2>
          <ul>
            <li>
              <a className="row" href={contact.phoneHref}>
                <PhoneIcon />
                {contact.phone}
              </a>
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
      </div>

      <p className="legal">© {currentYear} Erisent Electro Controls. All rights reserved.</p>
    </footer>
  )
}
