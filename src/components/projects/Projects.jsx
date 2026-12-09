import { PROJECTS_CONTENT } from './projectsConfig'
import ProjectCard from './ProjectCard'
import SectionHeader from '../SectionHeader'
import './Projects.css'

function Projects() {
  const { title, description, items } = PROJECTS_CONTENT
  const featured = items.filter((project) => project.featured)
  const otherProjects = items.filter((project) => !project.featured)

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <SectionHeader title={title} description={description} headingId="projects-heading" />

      <div className="projects-featured">
        {featured.map((project, index) => (
          <ProjectCard key={project.id} {...project} lead={index === 0} />
        ))}
      </div>

      <details className="projects-archive">
        <summary className="projects-archive-toggle">More projects ({otherProjects.length})</summary>
        <div className="projects-archive-grid">
          {otherProjects.map((project) => <ProjectCard key={project.id} {...project} />)}
        </div>
      </details>
    </section>
  )
}

export default Projects
