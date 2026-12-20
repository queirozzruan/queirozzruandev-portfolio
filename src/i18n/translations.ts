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
    role: 'Desenvolvedor de software.',
    aboutTitle: 'Sobre mim',
    aboutText:
      'Este é meu espaço para compartilhar projetos e explorar a relação entre código, interfaces e arte ASCII. O portfólio está em construção.',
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
    description: 'Portfólio de Ruan Queiroz, desenvolvedor de software.',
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
    role: 'Software developer.',
    aboutTitle: 'About me',
    aboutText:
      'This is my space to share projects and explore the connection between code, interfaces, and ASCII art. The portfolio is a work in progress.',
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
    description: 'Ruan Queiroz’s portfolio, software developer.',
  },
}

export type Language = keyof typeof translations
export type Translation = (typeof translations)['pt-BR']
