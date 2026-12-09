import { CONTACT_CONTENT } from './contactConfig'
import ContactInfo from './ContactInfo'
import ContactSocials from './ContactSocials'
import Reveal from '../Reveal'
import './Contact.css'

function Contact() {
  const { eyebrow, title, description, availability, methods } = CONTACT_CONTENT

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <Reveal className="contact-panel">
        <div className="contact-panel-decor" aria-hidden="true">
          <div className="contact-orb contact-orb--one" />
          <div className="contact-orb contact-orb--two" />
        </div>

        <div className="contact-panel-inner">
          <p className="contact-eyebrow">{eyebrow}</p>
          <h2 id="contact-heading" className="contact-title">{title}</h2>
          <p className="contact-description">{description}</p>

          <div className="contact-grid">
            <ContactInfo availability={availability} methods={methods} />
            <ContactSocials />
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default Contact
