import TechnologyLinks from './TechnologyLinks'
import type { Translation } from '../i18n/translations'

export default function ExperienceTimeline({ text }: { text: Translation }) {
  return (
    <details className="experience-disclosure">
      <summary>
        <span className="experience-toggle">
          <span className="when-closed">{text.showJourney}</span>
          <span className="when-open">{text.hideJourney}</span>
        </span>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </summary>
      <ol className="timeline">
        {text.experienceEntries.map((entry) => (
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
    </details>
  )
}
