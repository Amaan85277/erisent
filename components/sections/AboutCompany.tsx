import Image from 'next/image'
import distributionBoardImage from '@/public/distribution-boards.webp'

export default function AboutCompany() {
  return (
    <>
      <section className="band about-top">
        <h1>About Erisent Electro Controls</h1>
        <p className="lead">
          Erisent Electro Controls is a leading manufacturer of electrical control panels,
          specializing in the design, development, and production of high-quality control systems for
          industrial and infrastructure applications.
        </p>
      </section>

      <section className="band about-body">
        <Image
          className="wide"
          src={distributionBoardImage}
          alt="Distribution Boards - Industrial electrical control panel"
          sizes="(max-width: 960px) 90vw, 50vw"
        />
        <div className="about-text">
          <p>
            With a commitment to excellence and innovation, we have established ourselves as a
            trusted partner for businesses requiring reliable electrical control solutions. Our
            expertise spans across various types of panels including LT, MCC, PCC, PLC, and APFC
            panels, each engineered to meet the specific needs of our clients.
          </p>
          <p>
            Our state-of-the-art manufacturing facility is equipped with modern machinery and staffed
            by skilled professionals who ensure every panel meets the highest standards of quality,
            safety, and performance. We adhere to international standards and regulations, providing
            our clients with products that are not only efficient but also compliant with industry
            requirements.
          </p>
          <p>
            At Erisent Electro Controls, we believe in building long-term relationships with our
            clients through exceptional service, timely delivery, and continuous support. Our team
            works closely with customers from the initial design phase through installation and
            beyond, ensuring complete satisfaction at every step.
          </p>
        </div>
      </section>
    </>
  )
}
