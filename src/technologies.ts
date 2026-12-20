export const technologies = {
  Electron: { icon: 'electron.svg', docs: 'https://www.electronjs.org/docs/latest/' },
  JavaScript: {
    icon: 'javascript.svg',
    docs: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  HTML: { icon: 'html5.svg', docs: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
  'Tailwind CSS': { icon: 'tailwindcss.svg', docs: 'https://tailwindcss.com/docs' },
  Codex: {
    icon: 'codex.svg',
    docs: 'https://github.com/openai/codex#readme',
  },
  'Claude Code': {
    icon: 'claude.svg',
    docs: 'https://code.claude.com/docs/en/overview',
  },
  TypeScript: {
    icon: 'simple-icons-typescript.svg',
    docs: 'https://www.typescriptlang.org/docs/',
  },
  'Node.js': {
    icon: 'simple-icons-nodedotjs.svg',
    docs: 'https://nodejs.org/api/',
  },
  React: {
    icon: 'simple-icons-react.svg',
    docs: 'https://react.dev/learn',
  },
  PostgreSQL: {
    icon: 'simple-icons-postgresql.svg',
    docs: 'https://www.postgresql.org/docs/',
  },
  'AWS Lambda': {
    icon: 'aws-lambda.svg',
    docs: 'https://docs.aws.amazon.com/lambda/',
  },
  'React Native': {
    icon: 'simple-icons-react.svg',
    docs: 'https://reactnative.dev/docs/getting-started',
  },
  Expo: {
    icon: 'simple-icons-expo.svg',
    docs: 'https://docs.expo.dev/',
  },
  Flutter: {
    icon: 'simple-icons-flutter.svg',
    docs: 'https://docs.flutter.dev/',
  },
  Dart: {
    icon: 'simple-icons-dart.svg',
    docs: 'https://dart.dev/guides',
  },
  Firebase: {
    icon: 'simple-icons-firebase.svg',
    docs: 'https://firebase.google.com/docs',
  },
}

export type TechnologyName = keyof typeof technologies
