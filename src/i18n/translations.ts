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
    stackTitle: 'Tech stack',
    stackStart: 'Este site está sendo feito com',
    and: 'e',
    stackEnd: 'Vou listar aqui as outras ferramentas que fazem parte do meu trabalho.',
    experienceText:
      'Minha trajetória profissional e minhas contribuições vão aparecer aqui em poucas linhas.',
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
    stackTitle: 'Tech stack',
    stackStart: 'This site is built with',
    and: 'and',
    stackEnd: 'I’ll list the other tools I use in my work here.',
    experienceText:
      'A brief overview of my professional journey and contributions will appear here.',
    findMe: 'Find me on',
    scene: 'Clownfish and blue Siamese betta swimming among ASCII anemones',
    credit: 'ASCII Lab ↗',
    title: 'Ruan Queiroz — Portfolio',
    description: 'Ruan Queiroz’s portfolio, fullstack and mobile developer.',
  },
}

export type Language = keyof typeof translations
export type Translation = (typeof translations)['pt-BR']
