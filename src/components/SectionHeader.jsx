import Reveal from './Reveal'
import './SectionHeader.css'

function SectionHeader({ eyebrow, title, description, headingId }) {
  return (
    <Reveal as="header" className="section-header">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 id={headingId} className="section-title">
        {title}
      </h2>
      {description ? (
        <p className="section-description">{description}</p>
      ) : null}
    </Reveal>
  )
}

export default SectionHeader
