import Image from 'next/image'
import plcPanelImage from '@/public/plc-panel.jpg'

const reasons = [
  {
    title: 'Engineering Expertise',
    description:
      'Our team of experienced engineers brings deep knowledge in electrical systems design and industrial automation.',
  },
  {
    title: 'Quality & Compliance',
    description:
      'All our panels are built to international standards with rigorous quality control and compliance certifications.',
  },
  {
    title: 'Custom-Built Solutions',
    description:
      'We design and manufacture panels tailored to your specific requirements, ensuring optimal performance.',
  },
  {
    title: 'Reliable Support',
    description:
      'Comprehensive after-sales support and maintenance services to keep your operations running smoothly.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="band why">
      <div className="why-photo">
        <Image
          src={plcPanelImage}
          alt="PLC Control Panels - Industrial electrical control panel"
          fill
          sizes="(max-width: 960px) 90vw, 40vw"
        />
      </div>
      <div>
        <h2>Why Choose Us</h2>
        <p className="lead">
          We combine technical excellence with customer-focused service to deliver electrical control
          solutions that exceed expectations.
        </p>
        <ul>
          {reasons.map((reason) => (
            <li key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
