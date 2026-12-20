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
O betta é desenhado em TypeScript. O panorama usa o renderizador do ASCII Lab, ampliado com anêmonas, rochas e corais que compartilham a mesma câmera. Em telas pequenas, o site usa os quadros menores de lap/.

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

## Contribuições do GitHub

O calendário busca os últimos 12 meses na API pública
[GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api).
Atualiza ao abrir o site, a cada cinco minutos com a aba visível e ao retornar à aba.
O provedor pode manter dados em cache por até uma hora. Nenhum token é enviado ao navegador.

## Regenerar o panorama

O script usa uma revisão fixa do renderizador original e mantém os créditos e a licença MIT.
Com Python, uv, curl e uma fonte monoespaçada TTF disponíveis, execute:

```bash
uv run --with numpy --with pillow python scripts/render-aquarium.py --font /caminho/para/fonte.ttf --output /tmp/aquarium-panorama
```

Após conferir os quadros, copie os arquivos numerados para `public/clownfish/panorama/`.
São 22 segundos a 30 quadros por segundo, com 640 colunas, usando o mesmo zoom e projeção em toda a cena.
