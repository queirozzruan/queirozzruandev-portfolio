# Ruan Queiroz's Portfolio

A personal portfolio built with React, TypeScript, and Vite, featuring an ASCII aquarium rendered on Canvas.
Introduction and experience content is still a work in progress.

## Development

```bash
npm ci
npm run dev
```

## Checks and build

```bash
npm run typecheck
npm run format:check
npm run build
```

Production files are generated in `dist/`. Run `npm run preview` to preview the build locally.

## ASCII art

The clownfish scene is adapted from [ASCII Lab by Aleksandr Sapozhkov](https://github.com/sapozhkov/ascii-lab-public/tree/main/01-clownfish),
under the MIT license preserved in `public/clownfish/LICENSE.txt`.
Lossless WebP files in `public/clownfish/lap/` and `public/clownfish/panorama/` store character and color data for each second of animation. The browser decodes these data pages and draws them on Canvas.
The betta is drawn in TypeScript. The panorama extends the ASCII Lab renderer with anemones, rocks, and corals that share the same camera. Smaller screens use the smaller frames in `lap/`.

## Project structure

- `src/components/` — UI and aquarium lifecycle.
- `src/aquarium/` — fish rendering, scenery, and frame decoding.
- `src/i18n/` — interface translations.
- `src/style.css` — responsive styles.

Run `npm run format` to apply Prettier formatting.

## Workflow and commits

This project follows trunk-based development, keeping `main` functional.
Keep changes small, validate them, and use Conventional Commits, such as
`feat: add project`, `fix: correct navigation`, and `refactor: organize component`.

## GitHub contributions

The calendar fetches the last 12 months of activity from the public
[GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api).
It refreshes when the site opens, every five minutes while the tab is visible, and when returning to the tab.
The provider may cache data for up to one hour. No token is sent to the browser.

## Regenerating the panorama

The script uses a pinned revision of the original renderer and preserves its attribution and MIT license.
With Python, uv, curl, and a monospace TTF font available, run:

```bash
uv run --with numpy --with pillow python scripts/render-aquarium.py --font /path/to/font.ttf --output /tmp/aquarium-panorama
```

After checking the frames, copy the numbered files to `public/clownfish/panorama/`.
The animation contains 22 seconds at 30 frames per second, with 640 columns and consistent zoom and projection throughout the scene.
The character atlas remains in PNG format. Lossless WebP compression preserves character IDs and RGB565 color values.
