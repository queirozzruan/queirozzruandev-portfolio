import { useEffect, useState } from 'react'
import { translations } from './i18n/translations'
import type { Language } from './i18n/translations'
import Aquarium from './components/Aquarium'
import SocialLinks from './components/SocialLinks'
import BackloggdLink from './components/BackloggdLink'
import ExperienceTimeline from './components/ExperienceTimeline'
import TechnologyLinks from './components/TechnologyLinks'
import ContributionCalendar from './components/ContributionCalendar'

function App() {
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
        <a className="home-link" href="#inicio">
          rq.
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

        <section id="projetos" className="text-section">
          <h2>{t.projects}</h2>
          <div>
            <div className="project-list">
              {t.projectEntries.map((project) => (
                <article className="project" key={project.url}>
                  <h3>
                    <a href={project.url} target="_blank" rel="noreferrer">
                      {project.name} ↗
                    </a>
                  </h3>
                  <p>{project.description}</p>
                  <TechnologyLinks names={project.tools} />
                </article>
              ))}
            </div>
            <ContributionCalendar text={t} language={language} />
          </div>
        </section>

        <section id="experiencia" className="text-section">
          <h2>{t.experience}</h2>
          <ExperienceTimeline text={t} />
        </section>

        <hr />
        <footer id="contato">
          <span>{t.findMe}</span>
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
