# AGENTS.md

The ASML AI talk deck ("Getting the Most from AI"): one Astro page with reveal.js, served by GitHub Pages at https://atilileri.github.io/asml-ai/.

## Domain docs

Single-context. Read `GLOSSARY.md` before naming anything; it is **normative**, so code and issues that disagree with it are wrong. Decisions are in `docs/adr/`. See `docs/agents/domain.md`.

## Issue tracker

GitHub Issues on this repo, through `gh`. See `docs/agents/issue-tracker.md` and `docs/agents/triage-labels.md`. Until 2026-12-18 the deck lived in `atilileri/atilileri.github.io`, so every bare `#N` in the code, docs and history before that date is an issue **there**: read it with `gh issue view N -R atilileri/atilileri.github.io`.

## The base path

GitHub Pages serves this repo at `/<repo-name>/`, so `base` in `astro.config.mjs` is `/asml-ai`. Vite adds it to URLs in CSS. A URL written by hand in markup or script (the favicon `<link>`) has to carry it itself. Renaming the repo moves the deck's address.

## Goldens

The deck walk (`tests/deck-walk.spec.ts`) checks every slide and fragment, forward and backward, against committed screenshots. The goldens are rendered in the Playwright Docker image that CI uses, so run them there:

1. `npm run test:docker` checks the deck.
2. `npm run test:docker:goldens` rewrites the goldens after an intended visual change. Review each changed image before committing it.

A run straight on a desktop differs by font rasterisation, so it checks nothing. The header of `tests/deck-walk.spec.ts` records where the goldens came from and the benchmark chart's font race.
