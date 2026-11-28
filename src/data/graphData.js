// The philosophy graph: 100 supplied nodes on Stoicism and sexual ethics,
// assembled with type metadata, layers, and edge-kind labels. Same shape as
// the interview graph's graphData.js.
import { NODES, EDGES, FRAMING } from './philosophyData';

export { NODES, EDGES, FRAMING };

/** Five node types share the established hue families; shape tells people,
 *  texts and ideas apart. */
export const TYPE_COLORS = {
  ancient: 'var(--fam-infra)',
  modern:  'var(--fam-python)',
  text:    'var(--fam-ci)',
  concept: 'var(--fam-depth)',
  ethics:  'var(--fam-fire)',
};

/** circle = people, square = texts and schools, diamond = ideas. */
export const TYPE_SHAPES = {
  ancient: 'circle', modern: 'circle',
  text: 'square',
  concept: 'diamond', ethics: 'diamond',
};

export const TYPE_LABELS = {
  ancient: 'Ancient figure',
  modern: 'Modern figure',
  text: 'Text or school',
  concept: 'Core Stoic idea',
  ethics: 'Sexual ethics',
};

/** Mix a CSS color with transparency, e.g. tint('var(--fam-infra)', 40). */
export const tint = (color, percent) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

/** Filter-bar layers: which node types each view shows. */
export const LAYERS = [
  { id: 'all',     label: 'All 100',    types: Object.keys(TYPE_COLORS) },
  { id: 'lineage', label: 'Lineage',    types: ['ancient', 'text'] },
  { id: 'modern',  label: 'Modern',     types: ['modern'] },
  { id: 'core',    label: 'Core ideas', types: ['concept'] },
  { id: 'ethics',  label: 'Sexual ethics', types: ['ethics', 'concept'] },
];

export const EDGE_KINDS = {
  relates_to: 'relates to',
};

const nodeById = new Map(NODES.map(n => [n.id, n]));
export const nodeBy = id => nodeById.get(id);

export const DEGREE = new Map(NODES.map(n => [n.id, 0]));
for (const e of EDGES) {
  DEGREE.set(e.source, (DEGREE.get(e.source) ?? 0) + 1);
  DEGREE.set(e.target, (DEGREE.get(e.target) ?? 0) + 1);
}

/** Edges touching a node, normalized so `other` is the far end. */
export function edgesFor(id) {
  const out = [];
  for (const e of EDGES) {
    if (e.source === id) out.push({ kind: e.kind, other: e.target, direction: 'out' });
    else if (e.target === id) out.push({ kind: e.kind, other: e.source, direction: 'in' });
  }
  return out;
}

/** Nodes visible in a layer, plus the edges with both ends visible. */
export function layerGraph(layerId) {
  const layer = LAYERS.find(l => l.id === layerId) ?? LAYERS[0];
  const types = new Set(layer.types);
  const nodes = NODES.filter(n => types.has(n.type));
  const visible = new Set(nodes.map(n => n.id));
  const edges = EDGES.filter(e => visible.has(e.source) && visible.has(e.target));
  return { nodes, edges };
}
