import { useEffect, useState } from 'react'
import { translations } from './i18n/translations'
import type { Language } from './i18n/translations'
import Aquarium from './components/Aquarium'
import SocialLinks from './components/SocialLinks'
import BackloggdLink from './components/BackloggdLink'
import ExperienceTimeline from './components/ExperienceTimeline'
import TechnologyLinks from './components/TechnologyLinks'
import ContributionCalendar from './components/ContributionCalendar'
import ProjectList from './components/ProjectList'
import ExpandButton from './components/ExpandButton'
import useSectionReveal from './hooks/useSectionReveal'

function App() {
  useSectionReveal()
  const [projectsExpanded, setProjectsExpanded] = useState(false)
  const [experienceExpanded, setExperienceExpanded] = useState(false)
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem('portfolio-language') === 'en-US' ? 'en-US' : 'pt-BR'
    } catch {
      return 'pt-BR'
    }
  })
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description)
    try {
      localStorage.setItem('portfolio-language', language)
    } catch {
      // Switching remains available when browser storage is disabled.
    }
  }, [language, t])

  return (
    <div className="page" id="inicio">
      <header className="site-header">
        <a className="home-link" href="#inicio" aria-label={t.home}>
          <span className="brand-letters" aria-hidden="true">
            rq
          </span>
        </a>
        <div className="header-actions">
          <nav aria-label={t.navigation}>
            <a href="#projetos">{t.projects}</a>
            <a href="#sobre">{t.about}</a>
            <a href="#contato">{t.contact}</a>
          </nav>
          <button
            className="language-switch"
            aria-label={t.switchLanguage}
            title={t.switchLanguage}
            onClick={() => setLanguage(language === 'pt-BR' ? 'en-US' : 'pt-BR')}
          >
            <span aria-hidden="true">{language === 'pt-BR' ? 'PT' : 'EN'}</span>
          </button>
        </div>
      </header>

      <main>
        <div className="intro">
          <div>
            <p className="kicker">{t.hello}</p>
            <h1>
              Ruan Queiroz<span className="period">.</span>
            </h1>
            <p className="subtitle">{t.role}</p>
            <div className="intro-links">
              <SocialLinks label={t.findMe} />
              <a className="email-link" href="mailto:ruanqueirozdev@gmail.com">
                ruanqueirozdev@gmail.com
              </a>
            </div>
          </div>
          <section id="sobre" className="intro-about" aria-labelledby="about-title">
            <h2 id="about-title">{t.aboutTitle}</h2>
            <p>{t.aboutText}</p>
            <p>
              {t.personalText} <BackloggdLink />.
            </p>
          </section>
        </div>

        <Aquarium text={t} />

        <section id="stack" className="text-section">
          <h2>{t.stackTitle}</h2>
          <TechnologyLinks
            names={[
              'TypeScript',
              'Node.js',
              'React',
              'React Native',
              'Flutter',
              'PostgreSQL',
              'Codex',
              'Claude Code',
            ]}
          />
        </section>

        <section id="projetos" className="text-section expandable-section">
          <div className="section-heading">
            <h2>{t.projects}</h2>
            <ExpandButton
              expanded={projectsExpanded}
              onToggle={() => setProjectsExpanded(!projectsExpanded)}
              controls="more-projects"
              more={t.showMore}
              less={t.showLess}
            />
          </div>
          <div>
            <ProjectList text={t} expanded={projectsExpanded} />
            <ContributionCalendar text={t} language={language} />
          </div>
        </section>

        <section id="experiencia" className="text-section expandable-section">
          <div className="section-heading">
            <h2>{t.experience}</h2>
            <ExpandButton
              expanded={experienceExpanded}
              onToggle={() => setExperienceExpanded(!experienceExpanded)}
              controls="more-experiences"
              more={t.showMore}
              less={t.showLess}
            />
          </div>
          <ExperienceTimeline text={t} expanded={experienceExpanded} />
        </section>

        <hr />
        <footer id="contato">
          <span className="footer-credit">
            © {new Date().getFullYear()} · {t.createdBy} queirozzruan
          </span>
          <div className="footer-links">
            <SocialLinks label={t.findMe} />
            <a className="email-link" href="mailto:ruanqueirozdev@gmail.com">
              ruanqueirozdev@gmail.com
            </a>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
