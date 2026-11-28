import { describe, expect, it } from 'vitest';
import { NODES, EDGES, FRAMING } from './philosophyData';
import { DEGREE, LAYERS, layerGraph } from './graphData';

describe('philosophy graph data', () => {
  it('has exactly 100 nodes with unique ids in the five supplied families', () => {
    expect(NODES).toHaveLength(100);
    expect(new Set(NODES.map(n => n.id)).size).toBe(100);
    const byType = {};
    for (const n of NODES) byType[n.type] = (byType[n.type] ?? 0) + 1;
    expect(byType).toEqual({ ancient: 25, modern: 10, text: 14, concept: 21, ethics: 30 });
  });

  it('gives every node a label and summary', () => {
    for (const n of NODES) {
      expect(n.label.length).toBeGreaterThan(0);
      expect(n.summary.length).toBeGreaterThan(20);
    }
  });

  it('keeps every edge between real nodes with no duplicates', () => {
    const ids = new Set(NODES.map(n => n.id));
    const seen = new Set();
    for (const e of EDGES) {
      expect(ids.has(e.source)).toBe(true);
      expect(ids.has(e.target)).toBe(true);
      const key = `${e.source}->${e.target}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);
    }
  });

  it('counts degrees consistently and keeps the supplied framing text', () => {
    expect([...DEGREE.values()].reduce((a, b) => a + b, 0)).toBe(EDGES.length * 2);
    expect(FRAMING.intro).toContain('interpretive labels');
    expect(FRAMING.conclusion).toContain('reason-governed sexual ethics');
  });

  it('shows all 100 nodes on the default layer', () => {
    expect(LAYERS[0].id).toBe('all');
    expect(layerGraph('all').nodes).toHaveLength(100);
  });
});
