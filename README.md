# Portfólio de Ruan Queiroz

Portfólio bilíngue em React, TypeScript e Vite, com aquário ASCII em Canvas.
Os textos de apresentação e experiência ainda estão em construção.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Verificação e build

```bash
npm run typecheck
npm run format:check
npm run build
```

Os arquivos de produção são gerados em `dist/`. Use `npm run preview` para visualizá-los.

## Arte ASCII

A cena do peixe-palhaço é derivada do [ASCII Lab, de Aleksandr Sapozhkov](https://github.com/sapozhkov/ascii-lab-public/tree/main/01-clownfish),
sob licença MIT, preservada em `public/clownfish/LICENSE.txt`.
Os PNGs de `public/clownfish/lap/` armazenam os caracteres e suas cores para cada segundo da animação.
O betta e a extensão lateral do cenário são desenhados em TypeScript.

## Organização

- `src/components/` — interface e ciclo de vida do aquário.
- `src/aquarium/` — desenho dos peixes, cenário e leitura dos quadros.
- `src/i18n/` — textos em português brasileiro e inglês americano.
- `src/style.css` — estilos responsivos.

Use `npm run format` para aplicar a formatação do Prettier.

## Desenvolvimento e commits

O projeto segue trunk-based development, com a `main` sempre funcional.
Faça mudanças pequenas, valide-as e use Conventional Commits, como
`feat: adicionar projeto`, `fix: corrigir navegacao` e `refactor: organizar componente`.
