import type { Translation } from '../i18n/translations'
import TechnologyLinks from './TechnologyLinks'

function Project({ project }: { project: Translation['projectEntries'][number] }) {
  return (
    <article className="project">
      <h3>
        <a href={project.url} target="_blank" rel="noreferrer">
          {project.name} ↗
        </a>
      </h3>
      <p>{project.description}</p>
      <TechnologyLinks names={project.tools} />
    </article>
  )
}

export default function ProjectList({ text, expanded }: { text: Translation; expanded: boolean }) {
  return (
    <>
      {text.projectEntries.slice(0, 1).map((project) => (
        <Project key={project.url} project={project} />
      ))}
      {text.projectEntries.length > 1 && (
        <div
          id="more-projects"
          data-expanded={expanded}
          aria-hidden={!expanded}
          inert={!expanded}
          className="expanded-items"
        >
          <div className="expand-inner">
            <div className="project-list">
              {text.projectEntries.slice(1).map((project) => (
                <Project key={project.url} project={project} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
