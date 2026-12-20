import type { TechnologyName } from '../technologies'

export const translations = {
  'pt-BR': {
    navigation: 'Navegação principal',
    switchLanguage: 'Mudar para inglês dos EUA',
    about: 'Sobre',
    experience: 'Experiência',
    projects: 'Projetos',
    contact: 'Contato',
    portfolioProject: 'Portfólio pessoal',
    portfolioDescription:
      'Portfólio bilíngue com aquário em ASCII. Integração da cena do ASCII Lab e criação de um betta procedural no Canvas.',
    hello: 'Olá, eu sou',
    role: 'Desenvolvedor fullstack e mobile.',
    aboutTitle: 'Sobre mim',
    aboutText:
      'Gosto de explorar a criatividade e transformar ideias em apps que resolvem problemas reais, inclusive os meus.',
    personalText:
      'Fora do código, gosto de academia e videogames. Se quiser saber o que ando jogando, veja meu',
    stackTitle: 'Tecnologias e ferramentas',
    showJourney: 'Ver trajetória',
    hideJourney: 'Recolher trajetória',
    experienceEntries: [
      {
        organization: 'Bem-te-vi',
        period: 'Abr 2026 a atualmente',
        role: 'Desenvolvimento fullstack',
        contributions: [
          'Desenvolvimento e manutenção de sistemas, integrações, dashboards e funcionalidades do portal.',
          'Investigação de falhas em pagamentos, assinaturas e seguros, com análise de dados, logs, filas e reprocessamentos. Integrações com Intelbras, Educbank e Sabesp ParcelaMais.',
          'Correções de bugs, ajustes de regras de negócio e revisões de código, com trunk-based development, pull requests, releases e Kanban.',
        ],
        technologies: [
          'TypeScript',
          'Node.js',
          'React',
          'PostgreSQL',
          'AWS Lambda',
        ] satisfies TechnologyName[],
      },
      {
        organization: 'Pactus',
        period: 'Fev 2026 a abr 2026',
        role: 'Estágio em desenvolvimento mobile · Fortaleza, CE',
        contributions: [
          'Desenvolvimento do CISVALE, app de agendamento de consultas da rede pública na região do Maciço de Baturité, atendendo mais de 14 municípios.',
          'Colaboração em equipe com metodologias ágeis, no desenvolvimento do app e na integração com APIs.',
        ],
        technologies: ['TypeScript', 'React Native', 'Expo', 'Node.js'] satisfies TechnologyName[],
      },
      {
        organization: 'BabySteps',
        period: '25 abr 2025 a jul 2025',
        role: 'Desenvolvimento mobile · Projeto de extensão universitária',
        contributions: [
          'App de apoio aos cuidados com recém-nascidos e ao acompanhamento do desenvolvimento infantil, com chatbot baseado na caderneta oficial do bebê.',
          'Participação na arquitetura e no desenvolvimento completo do app com Flutter e Dart, implementação de funcionalidades e revisão de pull requests. Firebase como banco de dados.',
        ],
        technologies: ['Flutter', 'Dart', 'Firebase'] satisfies TechnologyName[],
      },
      {
        organization: 'Sistemas de Informação',
        period: 'Jul 2023 a jul 2027 · conclusão prevista',
        role: 'Formação acadêmica em andamento',
        contributions: [],
        technologies: [] satisfies TechnologyName[],
      },
    ],
    findMe: 'Encontre-me em',
    scene: 'Peixe-palhaço e betta siamês azul nadando entre anêmonas em ASCII',
    credit: 'ASCII Lab ↗',
    title: 'Ruan Queiroz — Portfólio',
    description: 'Portfólio de Ruan Queiroz, desenvolvedor fullstack e mobile.',
  },
  'en-US': {
    navigation: 'Main navigation',
    switchLanguage: 'Switch to Brazilian Portuguese',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    portfolioProject: 'Personal portfolio',
    portfolioDescription:
      'Bilingual portfolio with an ASCII aquarium. Integrating the ASCII Lab scene and creating a procedural betta in Canvas.',
    hello: 'Hi, I’m',
    role: 'Fullstack & mobile developer.',
    aboutTitle: 'About me',
    aboutText:
      'I enjoy exploring my creativity and turning ideas into apps that solve real problems, including my own.',
    personalText:
      'Outside of coding, I enjoy the gym and video games. To see what I’m playing, visit my',
    stackTitle: 'Technologies & tools',
    showJourney: 'View journey',
    hideJourney: 'Collapse journey',
    experienceEntries: [
      {
        organization: 'Bem-te-vi',
        period: 'Apr 2026 to present',
        role: 'Fullstack development',
        contributions: [
          'Building and maintaining systems, integrations, dashboards, and portal features.',
          'Investigating payment, subscription, and insurance issues through data, logs, queues, and reprocessing flows. Integrations with Intelbras, Educbank, and Sabesp ParcelaMais.',
          'Bug fixes, business rule updates, and code reviews using trunk-based development, pull requests, releases, and Kanban.',
        ],
        technologies: [
          'TypeScript',
          'Node.js',
          'React',
          'PostgreSQL',
          'AWS Lambda',
        ] satisfies TechnologyName[],
      },
      {
        organization: 'Pactus',
        period: 'Feb 2026 to Apr 2026',
        role: 'Mobile development internship · Fortaleza, Brazil',
        contributions: [
          'Developed CISVALE, a public healthcare appointment booking app serving more than 14 municipalities in the Maciço de Baturité region.',
          'Collaborated with the team using agile methods to develop the app and integrate APIs.',
        ],
        technologies: ['TypeScript', 'React Native', 'Expo', 'Node.js'] satisfies TechnologyName[],
      },
      {
        organization: 'BabySteps',
        period: 'Apr 25, 2025 to Jul 2025',
        role: 'Mobile development · University outreach project',
        contributions: [
          'App supporting newborn care and child development tracking, with a chatbot based on the official child health handbook.',
          'Contributed to the architecture and full app development using Flutter and Dart, implementing features and reviewing pull requests. Used Firebase as the database.',
        ],
        technologies: ['Flutter', 'Dart', 'Firebase'] satisfies TechnologyName[],
      },
      {
        organization: 'Information Systems',
        period: 'Jul 2023 to Jul 2027 · expected graduation',
        role: 'Ongoing university studies',
        contributions: [],
        technologies: [] satisfies TechnologyName[],
      },
    ],
    findMe: 'Find me on',
    scene: 'Clownfish and blue Siamese betta swimming among ASCII anemones',
    credit: 'ASCII Lab ↗',
    title: 'Ruan Queiroz — Portfolio',
    description: 'Ruan Queiroz’s portfolio, fullstack and mobile developer.',
  },
}

export type Language = keyof typeof translations
export type Translation = (typeof translations)['pt-BR']
