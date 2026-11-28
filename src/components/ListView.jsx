import React from "react";
import { useMemo, useState } from 'react';
import { NODES, DEGREE, TYPE_LABELS, layerGraph } from '../data/graphData';

/** Searchable list of every node, in ID order - the keyboard-first path into the graph. */
export default function ListView({ layer = 'all', onSelect, selectedId }) {
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visible = new Set(layerGraph(layer).nodes.map(n => n.id));
    return NODES
      .filter(n => visible.has(n.id))
      .filter(n => !q
        || n.id.toLowerCase().includes(q)
        || n.label.toLowerCase().includes(q)
        || n.summary.toLowerCase().includes(q));
  }, [query, layer]);

  return (
    <div className="panel-scroll h-full overflow-y-auto p-4">
      <input
        type="search"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search 100 nodes..."
        aria-label="Search nodes"
        className="mb-3 w-full rounded-md border px-3 py-2 text-sm"
        style={{ borderColor: 'var(--line)', background: 'var(--paper-raised)', color: 'var(--ink)' }}
      />
      <ul className="flex flex-col gap-1">
        {rows.map(n => (
          <li key={n.id}>
            <button
              className="w-full rounded-md border px-3 py-2 text-left"
              style={{
                borderColor: n.id === selectedId ? 'var(--ink)' : 'var(--line)',
                background: 'var(--paper-raised)',
              }}
              onClick={() => onSelect(n.id)}>
              <span className="chip mono">{n.id}</span>
              <span className="ml-2 text-sm font-medium">{n.label}</span>
              <span className="chip ml-2">{TYPE_LABELS[n.type] ?? n.type}</span>
              <span className="ml-2 text-xs" style={{ color: 'var(--ink-faint)' }}>{DEGREE.get(n.id) ?? 0} links</span>
              <p className="mt-1 line-clamp-2 text-xs" style={{ color: 'var(--ink-soft)' }}>{n.summary}</p>
            </button>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>No matches.</p>}
    </div>
  );
}
