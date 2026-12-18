// @ts-check
import { defineConfig } from "astro/config";

// This repo is one GitHub Pages project site. Pages serves a project repo at
// /<repo-name>/, so `base` must stay "/asml-ai" for as long as the repo keeps
// that name. Vite prefixes it onto the font URLs in src/styles/theme-asml.css;
// the one URL written by hand, the favicon <link>, carries it explicitly.
export default defineConfig({
  site: "https://atilileri.github.io",
  base: "/asml-ai",
});
