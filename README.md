# Stoa and Eros

**Sexual Ethics and Ideas from the Stoics to Today.** A 100-node interactive graph. Interpretive labels as supplied, not independently verified scholarship.

An interactive force-directed graph of 100 supplied nodes connecting ancient
Stoic (and non-Stoic) figures, modern reception, texts and schools, core Stoic
ideas, and sexual-ethics concepts. Same app family as the interview graph and
the Ulysses graph: Vite + React + d3, Tailwind, paper-and-ink palette.

**Content status:** every node description and every connection is preserved
exactly as supplied by the owner. They are interpretive labels, not a
canonical Stoic list and not independently verified scholarship. The page says
so in its About panel.

## Views

- **All 100** (default), **Lineage** (ancient figures + texts/schools),
  **Modern**, **Core ideas**, **Sexual ethics** (with the core ideas that feed
  it)
- **Graph** with Free / By type / Radial layouts, a spread slider, drag-to-pin
  (pins persist in the browser), and an **Unpin all** reset
- **List**: searchable, in ID order (P01-P35, T36-T49, C50-C70, S71-S100)
- **About**: the supplied introduction and conclusion, plus the
  interpretive-content note

## Develop

```bash
npm ci
npm run dev
```

## Build and test

```bash
npm test        # data integrity: 100 nodes, edge integrity, framing text
npm run lint
npm run build   # static site in dist/, relative base, deployable from any path
```

`main` deploys to GitHub Pages via `.github/workflows/pages.yml`.
