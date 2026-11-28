import { useState } from 'react';

/** Deep links: #view=list, #layer=ethics, #node=P17; About opens when the hash is empty or #about. */
function initialFromHash() {
  const p = new URLSearchParams(window.location.hash.slice(1));
  return {
    layer: p.get('layer'),
    view: p.get('view') === 'list' ? 'list' : 'graph',
    selectedId: p.get('node') ?? (p.has('view') || p.has('layer') ? null : ABOUT_ID),
  };
}
import { LAYERS } from './data/graphData';
import { LAYOUT_PRESETS, SPREAD_MIN, SPREAD_MAX, SPREAD_DEFAULT } from './graph/forces';
import { loadSpread, saveSpread } from './graph/pins';
import GraphView from './components/GraphView';
import NodePanel from './components/NodePanel';
import AboutPanel from './components/AboutPanel';
import ListView from './components/ListView';
import { useMediaQuery } from './hooks';

const ABOUT_ID = '__about';

export default function App() {
  const [init] = useState(initialFromHash);
  const [layer, setLayer] = useState(() => LAYERS.some(l => l.id === init.layer) ? init.layer : 'all');
  const [preset, setPreset] = useState('free');
  const [spread, setSpread] = useState(() => loadSpread(SPREAD_DEFAULT));
  const [selectedId, setSelectedId] = useState(init.selectedId);
  const [view, setView] = useState(init.view);
  const narrow = useMediaQuery('(max-width: 760px)');

  function changeSpread(v) {
    setSpread(v);
    saveSpread(v);
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex flex-wrap items-center gap-2 border-b px-3 py-2"
        style={{ borderColor: 'var(--line)' }}>
        <h1 className="mr-2 text-base font-semibold">Stoa and Eros<span className="ml-2 hidden text-xs font-normal sm:inline" style={{ color: 'var(--ink-soft, inherit)' }}>Sexual Ethics and Ideas from the Stoics to Today</span></h1>
        <button className={`ctl ${selectedId === ABOUT_ID ? 'active' : ''}`}
          onClick={() => setSelectedId(ABOUT_ID)}>About</button>

        <nav className="flex flex-wrap gap-1" aria-label="Layers">
          {LAYERS.map(l => (
            <button key={l.id} className={`ctl ${layer === l.id ? 'active' : ''}`}
              aria-pressed={layer === l.id}
              onClick={() => { setLayer(l.id); setSelectedId(null); }}>{l.label}</button>
          ))}
        </nav>

        <span className="mx-1" style={{ color: 'var(--line)' }}>|</span>

        <nav className="flex gap-1" aria-label="Layout">
          {LAYOUT_PRESETS.map(p => (
            <button key={p.id} className={`ctl ${preset === p.id ? 'active' : ''}`}
              onClick={() => setPreset(p.id)}>{p.label}</button>
          ))}
        </nav>

        <label className="flex items-center gap-1 text-xs" style={{ color: 'var(--ink-soft)' }}>
          Spread
          <input type="range" min={SPREAD_MIN} max={SPREAD_MAX} step={0.1} value={spread}
            onChange={e => changeSpread(Number(e.target.value))} aria-label="Spread" />
        </label>

        <span className="mx-1" style={{ color: 'var(--line)' }}>|</span>

        <button className={`ctl ${view === 'graph' ? 'active' : ''}`} onClick={() => setView('graph')}>Graph</button>
        <button className={`ctl ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>List</button>
      </header>

      <main className={`flex min-h-0 flex-1 ${narrow ? 'flex-col' : 'flex-row'}`}>
        <div className="min-h-0 min-w-0 flex-1">
          {view === 'graph' ? (
            <GraphView
              layer={layer}
              preset={preset}
              spread={spread}
              selectedId={selectedId === ABOUT_ID ? null : selectedId}
              onSelect={setSelectedId}
            />
          ) : (
            <ListView layer={layer} onSelect={setSelectedId}
              selectedId={selectedId === ABOUT_ID ? null : selectedId} />
          )}
        </div>
        {selectedId && (
          <div className={narrow ? 'max-h-[55%] border-t' : 'w-[380px] shrink-0'}
            style={{ borderColor: 'var(--line)' }}>
            {selectedId === ABOUT_ID ? (
              <AboutPanel onClose={() => setSelectedId(null)} />
            ) : (
              <NodePanel key={selectedId} nodeId={selectedId}
                onSelect={setSelectedId} onClose={() => setSelectedId(null)} />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
