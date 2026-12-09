function ProjectComparison({ label, results }) {
  return (
    <figure className="projects-comparison">
      <figcaption>{label}</figcaption>
      <ul>
        {results.map((result) => (
          <li key={result.label} className="projects-comparison-row">
            <span>{result.label}</span>
            <strong>{result.value}%</strong>
            <div className="projects-comparison-track" aria-hidden="true">
              <span style={{ width: `${result.value}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  )
}

function ProjectCard({ title, description, tech, links, comparison, image, lead }) {
  return (
    <article className={lead ? 'projects-card projects-card--lead' : 'projects-card'}>
      {comparison && <ProjectComparison {...comparison} />}
      {image && (
        <img
          className="projects-image"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      )}

      <div className="projects-card-body">
        <h3 className="projects-card-title">{title}</h3>
        <p className="projects-card-description">{description}</p>

        <ul className="projects-tag-list" aria-label="Project technologies">
          {tech.map((item) => <li key={item} className="projects-tag">{item}</li>)}
        </ul>

        <ul className="projects-links" aria-label="Project links">
          {links.map(({ label, href }) => {
            const external = href.startsWith('https://')

            return (
              <li key={href}>
                <a
                  className="projects-link"
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  {label} <span aria-hidden="true">→</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </article>
  )
}

export default ProjectCard
