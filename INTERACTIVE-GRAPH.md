# Interactive graph guide

## Where it lives

- Graph UI: `src/components/GraphView.jsx`
- Force layout: `src/graph/forces.js`
- Supplied source descriptions: `data-sources/node-descriptions.md`
- Live site: https://adamaslan.github.io/stoa-and-eros/

## Use it

- Switch views: All 100, Lineage, Modern, Core ideas, and Sexual ethics.
- Use Graph for Free, By type, or Radial layouts.
- Search the List view by name or ID.
- Click a node for its supplied description and connections.
- Drag nodes to pin them, adjust Spread, or use Unpin all to reset.
- Read About before citing the content; the labels are interpretive and preserved as supplied.

## Live versus in review

`main` deploys to GitHub Pages. The public page must keep the interpretive-content note. Do not turn supplied labels into independently verified scholarship without adding sources.

## Verification after graph changes

Run `npm test`, `npm run lint`, and `npm run build`. Check the 100-node count, edge integrity, view switching, node selection, List search, layout controls, and phone-width rendering.
