// Generates src/data/philosophyData.js from Adam's supplied Mermaid graph and descriptions.
import { readFileSync, writeFileSync } from 'node:fs';

const mermaid = readFileSync(new URL('./data-sources/graph.mmd', import.meta.url), 'utf8');
const md = readFileSync(new URL('./data-sources/node-descriptions.md', import.meta.url), 'utf8');

// --- Nodes from the Mermaid subgraph blocks (order of appearance) ---
const idType = id => id.startsWith('P') ? (+id.slice(1) <= 25 ? 'ancient' : 'modern')
  : id.startsWith('T') ? 'text' : id.startsWith('C') ? 'concept' : 'ethics';

const nodes = new Map();
for (const m of mermaid.matchAll(/^\s{4}([PTCS]\d+)\["(.+?)"\]/gm)) {
  const [, id, rawLabel] = m;
  const label = rawLabel.replace(/^\w+\s*-\s*/, ''); // strip "P01 - " prefix; id shown as chip
  if (nodes.has(id)) throw new Error(`duplicate node ${id}`);
  nodes.set(id, { id, type: idType(id), label });
}

// --- Edges from the Mermaid body (plain arrows; the last line carries Adam's
// instruction text after the edge, which the regex ignores) ---
const edges = [];
const seenEdge = new Set();
for (const m of mermaid.matchAll(/^\s{2}([PTCS]\d+)\s*[-–—]+>\s*([PTCS]\d+)/gm)) {
  const [, source, target] = m;
  const key = `${source}->${target}`;
  if (seenEdge.has(key)) throw new Error(`duplicate edge ${key}`);
  seenEdge.add(key);
  if (!nodes.has(source) || !nodes.has(target)) throw new Error(`edge to unknown node ${key}`);
  edges.push({ source, target, kind: 'relates_to' });
}

// --- Descriptions: intro, per-node summaries, conclusion ---
const parts = md.split(/^## /m);
const intro = parts[0].replace(/^Below is each node from the 100-node graph, in ID order.\s*/, '').trim();
const SECTION_TYPE = [
  [/Ancient people/i, 'ancient'],
  [/Modern and scholarly/i, 'modern'],
  [/Texts and schools/i, 'text'],
  [/Core Stoic ideas/i, 'concept'],
  [/Sexual ethics and practices/i, 'ethics'],
];
const strip = s => s.replace(/\*/g, '').replace(/\s+/g, ' ').trim();
const summaries = new Map();
for (const part of parts.slice(1)) {
  const header = part.split('\n', 1)[0];
  const type = SECTION_TYPE.find(([re]) => re.test(header))?.[1];
  if (!type) throw new Error(`unmapped section: ${header}`);
  for (const m of part.matchAll(/^- \*\*([PTCS]\d+)\s*—\s*(.+?)\*+:\s+(.+)$/gm)) {
    const [, id, title, body] = m;
    const n = nodes.get(id);
    if (!n) throw new Error(`description for unknown node ${id}`);
    if (n.type !== type) throw new Error(`type mismatch on ${id}`);
    if (summaries.has(id)) throw new Error(`duplicate description ${id}`);
    summaries.set(id, strip(body));
    n.title = strip(title); // cross-check against the Mermaid label below
  }
}
for (const [id, n] of nodes) {
  if (!summaries.has(id)) throw new Error(`missing description for ${id}`);
  const norm = s => s.toLowerCase().replace(/[’']s\b/g, '').replace(/[^a-z0-9]/g, '');; const a = norm(n.label);
  const b = norm(n.title);
  if (a !== b) throw new Error(`label mismatch ${id}: "${n.label}" vs "${n.title}"`);
  n.summary = summaries.get(id);
  delete n.title;
}

const concl = md.match(/In short:([\s\S]+)$/);
if (!concl) throw new Error('conclusion not found');
const conclusion = strip(concl[1]).replace(/Add these to the page\.?$/, '').trim();

const counts = {};
for (const n of nodes.values()) counts[n.type] = (counts[n.type] ?? 0) + 1;
console.log('nodes:', nodes.size, counts, 'edges:', edges.length);
if (nodes.size !== 100) throw new Error('expected 100 nodes');

const FRAMING = {
  intro: strip(intro),
  conclusion,
  note: 'Node descriptions and connections are preserved exactly as supplied: interpretive labels, not independently verified scholarship. Arrows show the suggested direction of influence or association.',
};

const out = `// Supplied 100-node philosophy graph: Stoicism and sexual ethics.
// Content preserved as supplied by the owner (iMessage, 2026-11-28): interpretive
// labels, not a canonical Stoic list. Do not edit for accuracy; correctness
// decisions belong to the owner.
export const NODES = ${JSON.stringify([...nodes.values()], null, 2)};
export const EDGES = ${JSON.stringify(edges, null, 2)};
export const FRAMING = ${JSON.stringify(FRAMING, null, 2)};
`;
writeFileSync(new URL('./src/data/philosophyData.js', import.meta.url), out);
console.log('wrote src/data/philosophyData.js,', out.length, 'bytes');
