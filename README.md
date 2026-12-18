# asml-ai

The ASML AI talk deck, "Getting the Most from AI": token literacy, model choice and a repeatable way of working with AI coding agents. One [Astro](https://astro.build) page with [reveal.js](https://revealjs.com), live at **https://atilileri.github.io/asml-ai/**.

The deck moved here from [atilileri.github.io](https://github.com/atilileri/atilileri.github.io) on 2026-12-18, with its history. Its old address, `/decks/asml-ai/`, redirects here. Issue numbers in commits and docs before that date refer to that repo.

## Layout

```
src/pages/index.astro     the deck: every slide
src/components/           slide components (roadmap divider, bill ladder, …)
src/lib/                  slide data and the widget modules (ADR 0002)
src/styles/theme-asml.css the "ASML Editorial" theme
public/fonts/             self-hosted fonts
tests/                    Playwright: deck walk (goldens) and pointer spec
docs/                     ADRs, research, user research
GLOSSARY.md               the deck's vocabulary (normative)
```

## Commands

```bash
npm ci                       # install
npm run dev                  # dev server at localhost:4321/asml-ai/
npm run build                # static build to dist/
npm run check                # astro check
npm run test:docker          # deck walk + pointer spec in the Playwright image
npm run test:docker:goldens  # rewrite the goldens after an intended change
```

Node >= 22.12 and Docker. Goldens are only valid when rendered in the Docker image, the same one CI uses.

## Deployment

`.github/workflows/deploy.yml` type-checks and runs the Playwright specs in the Playwright image on every push and pull request. A push to `main` deploys to GitHub Pages only when they pass.

## Licence

Code: [MIT](LICENSE). Content (`docs/`, `GLOSSARY.md`): [CC BY 4.0](LICENSE-CONTENT).
