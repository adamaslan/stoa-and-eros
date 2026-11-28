import React from 'react';
import { useMemo } from 'react';
import { EDGE_KINDS, FRAMING, TYPE_LABELS, edgesFor, nodeBy } from '../data/graphData';

/**
 * The detail panel: the supplied interpretive label for one node, then its
 * connections as supplied - related, never verified history.
 */
export default function NodePanel({ nodeId, onSelect, onClose }) {
  const node = nodeBy(nodeId);
  const edges = useMemo(() => (node ? edgesFor(node.id) : []), [node]);

  if (!node) return null;

  return (
    <aside className="panel-scroll flex h-full w-full flex-col gap-3 overflow-y-auto border-l p-4"
      style={{ borderColor: 'var(--line)', background: 'var(--paper-raised)' }}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="chip">{TYPE_LABELS[node.type] ?? node.type}</span>
          <span className="chip mono ml-1">{node.id}</span>
          <h2 className="mt-1 text-lg font-semibold leading-tight">{node.label}</h2>
        </div>
        <button className="ctl" onClick={onClose} aria-label="Close panel">x</button>
      </div>

      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{node.summary}</p>

      <section>
        <h3 className="text-sm font-semibold">Connections, as supplied</h3>
        <div className="mt-1 flex flex-wrap gap-1">
          {edges.map((e, i) => {
            const other = nodeBy(e.other);
            if (!other) return null;
            const verb = EDGE_KINDS[e.kind] ?? e.kind;
            return (
              <button key={i} className="chip clickable" onClick={() => onSelect(other.id)}
                title={`${node.label} ${verb} ${other.label}`}>
                {e.direction === 'out' ? '→' : '←'} {verb} · {other.label}
              </button>
            );
          })}
        </div>
      </section>

      <p className="mt-auto text-xs leading-relaxed" style={{ color: 'var(--ink-faint)' }}>{FRAMING.note}</p>
    </aside>
  );
}
