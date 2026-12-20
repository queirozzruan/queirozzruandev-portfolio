import type { TechnologyName } from '../technologies'

export const translations = {
  'pt-BR': {
    navigation: 'Navegação principal',
    home: 'Ruan Queiroz, início',
    switchLanguage: 'Mudar para inglês dos EUA',
    about: 'Sobre',
    experience: 'Experiência',
    projects: 'Projetos',
    contact: 'Contato',
    projectEntries: [
      {
        name: 'Vyu',
        url: 'https://github.com/queirozzruan/Vyu',
        description:
          'Leitor desktop de mangás e HQs em PDF, CBZ e CBR. Biblioteca local e preferências de leitura, construídas com Electron e TypeScript.',
        tools: ['Electron', 'TypeScript'] satisfies TechnologyName[],
      },
      {
        name: 'Portfólio pessoal',
        url: 'https://github.com/queirozzruan/queirozzruandev-portfolio',
        description: 'Este portfólio, onde compartilho meus projetos e um pouco sobre mim.',
        tools: ['React', 'TypeScript'] satisfies TechnologyName[],
      },
      {
        name: 'timetostudy',
        url: 'https://github.com/queirozzruan/timetostudy-pomo',
        description:
          'Pomodoro minimalista que criei para minhas sessões de estudo, com períodos de foco, pausas e lista de tarefas.',
        tools: ['JavaScript', 'HTML', 'Tailwind CSS'] satisfies TechnologyName[],
      },
    ],
    contributions: 'Atividade no GitHub',
    contributionCount: 'contribuições nos últimos 12 meses',
    calendarLoading: 'Carregando contribuições…',
    calendarError: 'Não foi possível atualizar as contribuições.',
    calendarRetry: 'Tentar novamente',
    calendarAutomatic: 'Atualização automática',
    less: 'Menos',
    more: 'Mais',
    viewGitHub: 'Ver no GitHub',
    hello: 'Bem-vindo! Me chamo',
    role: 'Desenvolvedor fullstack e mobile.',
    aboutTitle: 'Sobre mim',
    aboutText:
      'Gosto de explorar a criatividade e transformar ideias em apps que resolvem problemas reais, inclusive os meus.',
    personalText:
      'Fora do código, gosto de musculação e videogames. Se quiser saber o que ando jogando, veja meu',
    stackTitle: 'Tecnologias e ferramentas',
    showMore: 'Ver mais',
    showLess: 'Ver menos',
    experienceEntries: [
      {
        organization: 'Bem-te-vi',
        period: 'Abr 2026 a atualmente',
        role: 'Desenvolvimento fullstack',
        contributions: [
          'Desenvolvimento e manutenção de sistemas, integrações, dashboards e funcionalidades do portal.',
          'Investigação de falhas em pagamentos, assinaturas e seguros, com análise de dados, logs, filas e reprocessamentos. Integrações com Intelbras, Educbank, Sabesp e Parcela Mais.',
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
    createdBy: 'Criado por',
    scene: 'Peixe-palhaço e betta siamês azul nadando entre anêmonas em ASCII',
    aquariumLoading: 'Preparando o aquário…',
    aquariumError: 'O aquário está demorando para carregar.',
    credit: 'ASCII Lab ↗',
    title: 'ruanqueiroz.dev',
    description: 'Portfólio de Ruan Queiroz, desenvolvedor fullstack e mobile.',
  },
  'en-US': {
    navigation: 'Main navigation',
    home: 'Ruan Queiroz, home',
    switchLanguage: 'Switch to Brazilian Portuguese',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    projectEntries: [
      {
        name: 'Vyu',
        url: 'https://github.com/queirozzruan/Vyu',
        description:
          'Desktop manga and comic reader for PDF, CBZ, and CBR files, with a local library and reading preferences. Built with Electron and TypeScript.',
        tools: ['Electron', 'TypeScript'] satisfies TechnologyName[],
      },
      {
        name: 'Personal portfolio',
        url: 'https://github.com/queirozzruan/queirozzruandev-portfolio',
        description: 'This portfolio, where I share my projects and a little about myself.',
        tools: ['React', 'TypeScript'] satisfies TechnologyName[],
      },
      {
        name: 'timetostudy',
        url: 'https://github.com/queirozzruan/timetostudy-pomo',
        description:
          'A minimal Pomodoro timer I built for my study sessions, with focus periods, breaks, and a task list.',
        tools: ['JavaScript', 'HTML', 'Tailwind CSS'] satisfies TechnologyName[],
      },
    ],
    contributions: 'GitHub activity',
    contributionCount: 'contributions in the last 12 months',
    calendarLoading: 'Loading contributions…',
    calendarError: 'Could not refresh contributions.',
    calendarRetry: 'Try again',
    calendarAutomatic: 'Updates automatically',
    less: 'Less',
    more: 'More',
    viewGitHub: 'View on GitHub',
    hello: 'Welcome! I’m',
    role: 'Fullstack & mobile developer.',
    aboutTitle: 'About me',
    aboutText:
      'I enjoy exploring my creativity and turning ideas into apps that solve real problems, including my own.',
    personalText:
      'Outside of coding, I enjoy weight training and video games. To see what I’m playing, visit my',
    stackTitle: 'Technologies & tools',
    showMore: 'See more',
    showLess: 'See less',
    experienceEntries: [
      {
        organization: 'Bem-te-vi',
        period: 'Apr 2026 to present',
        role: 'Fullstack development',
        contributions: [
          'Building and maintaining systems, integrations, dashboards, and portal features.',
          'Investigating payment, subscription, and insurance issues through data, logs, queues, and reprocessing flows. Integrations with Intelbras, Educbank, Sabesp, and Parcela Mais.',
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
    createdBy: 'Created by',
    scene: 'Clownfish and blue Siamese betta swimming among ASCII anemones',
    aquariumLoading: 'Preparing the aquarium…',
    aquariumError: 'The aquarium is taking longer to load.',
    credit: 'ASCII Lab ↗',
    title: 'ruanqueiroz.dev',
    description: 'Ruan Queiroz’s portfolio, fullstack and mobile developer.',
  },
}

export type Language = keyof typeof translations
export type Translation = (typeof translations)['pt-BR']
