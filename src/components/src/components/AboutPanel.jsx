import { FRAMING } from '../data/graphData';

/**
 * The framing panel: the owner's own introduction and conclusion for the
 * 100-node graph, plus the standing note that every label and connection is
 * interpretive and unverified.
 */
export default function AboutPanel({ onClose }) {
  return (
    <aside className="panel-scroll flex h-full w-full flex-col gap-3 overflow-y-auto border-l p-4"
      style={{ borderColor: 'var(--line)', background: 'var(--paper-raised)' }}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="chip">About this graph</span>
          <h2 className="mt-1 text-lg font-semibold leading-tight">Stoa and Eros: Sexual Ethics and Ideas from the Stoics to Today, 100 nodes</h2>
        </div>
        <button className="ctl" onClick={onClose} aria-label="Close panel">x</button>
      </div>

      <section>
        <h3 className="text-sm font-semibold">How to read it</h3>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{FRAMING.intro}</p>
      </section>

      <section>
        <h3 className="text-sm font-semibold">The five families</h3>
        <ul className="mt-1 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
          <li>P01-P25, ancient people and influences, including non-Stoic contrasts such as Plutarch and Galen</li>
          <li>P26-P35, modern and scholarly reception</li>
          <li>T36-T49, texts and schools</li>
          <li>C50-C70, core Stoic ideas</li>
          <li>S71-S100, sexual ethics and practices</li>
        </ul>
      </section>

      <section>
        <h3 className="text-sm font-semibold">In short</h3>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{FRAMING.conclusion}</p>
      </section>

      <section className="rounded-md border p-3" style={{ borderColor: 'var(--line)' }}>
        <h3 className="text-sm font-semibold">Status of these claims</h3>
        <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{FRAMING.note}</p>
      </section>
    </aside>
  );
}
