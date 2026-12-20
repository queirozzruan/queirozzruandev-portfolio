import TechnologyLinks from './TechnologyLinks'
import type { Translation } from '../i18n/translations'

function Timeline({ entries }: { entries: Translation['experienceEntries'] }) {
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={entry.organization}>
          <article>
            <p className="timeline-period">{entry.period}</p>
            <h3>{entry.organization}</h3>
            <p className="timeline-role">{entry.role}</p>
            {entry.contributions.length > 0 && (
              <ul className="timeline-contributions">
                {entry.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            )}
            {entry.technologies.length > 0 && <TechnologyLinks names={entry.technologies} />}
          </article>
        </li>
      ))}
    </ol>
  )
}

export default function ExperienceTimeline({
  text,
  expanded,
}: {
  text: Translation
  expanded: boolean
}) {
  return (
    <div>
      <Timeline entries={text.experienceEntries.slice(0, 1)} />
      {text.experienceEntries.length > 1 && (
        <div
          id="more-experiences"
          data-expanded={expanded}
          aria-hidden={!expanded}
          inert={!expanded}
          className="expanded-items"
        >
          <div className="expand-inner">
            <Timeline entries={text.experienceEntries.slice(1)} />
          </div>
        </div>
      )}
    </div>
  )
}
