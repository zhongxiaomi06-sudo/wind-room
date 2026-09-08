import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { initialMuted, persistMuted, playWindPhrase, stopAll, strikeChime, unlockAudio } from './audio';
import { CHIMES, DEFAULT_ACTIVE, SPARE_CHIMES, type ChimeId } from './chimes';
import { getEntitlements, PACKS, purchasePack, restorePacks, type PurchaseState } from './commerce';
import { arrangementName } from './composition';
import { beginGesture, finishGesture, type GestureStart } from './gestures';
import { onHostExit, track } from './eazo';
import sceneArt from '../content/approved-visual-v2.webp';

type Mode = 'room' | 'compose' | 'complete' | 'packs' | 'done';
const FOCUS_VIEWS = [4, 1, 3, 2] as const;

function ChimeShape({ id }: { id: ChimeId }) {
  if (id === 'bamboo') return <span className="shape bamboo"><i /><i /><i /></span>;
  if (id === 'aged-brass' || id === 'cast-iron') return <span className={`shape bell ${id}`}><i /></span>;
  if (id === 'aqua-glass' || id === 'smoke-glass') return <span className={`shape furin ${id}`}><i /><b /></span>;
  if (id === 'wood-cubes') return <span className="shape cubes"><i /><i /><i /></span>;
  if (id === 'blue-ceramic') return <span className="shape ceramic"><i /></span>;
  if (id === 'shell') return <span className="shape shells"><i /><i /><i /></span>;
  if (id === 'silver-tube') return <span className="shape silver"><i /><i /></span>;
  if (id === 'jade-tablets') return <span className="shape jade"><i /><i /><i /></span>;
  return <span className="shape stoneware"><i /><i /></span>;
}

interface HangingChimeProps {
  id: ChimeId;
  index: number;
  focused: boolean;
  motion: number;
  compose: boolean;
  onStrike(id: ChimeId, force: number, direction: number): void;
  onReplace?(index: number): void;
  onDropMaterial?(index: number, id: ChimeId): void;
}

function HangingChime({ id, index, focused, motion, compose, onStrike, onReplace, onDropMaterial }: HangingChimeProps) {
  const start = useRef<GestureStart | null>(null);
  const handleDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    start.current = beginGesture(event);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const handleUp = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const gesture = finishGesture(start.current ?? beginGesture(event), event);
    start.current = null;
    onStrike(id, gesture.force, gesture.direction);
    if (compose) onReplace?.(index);
  };
  return (
    <button
      className={`hanging-chime slot-${index + 1} material-${id}${focused ? ' is-focused' : ''}`}
      style={{ '--swing': `${motion}deg` } as React.CSSProperties}
      aria-label={`${CHIMES[id].label}, hook ${index + 1}`}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onStrike(id, 0.45, 0); }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => { const material = event.dataTransfer.getData('text/chime') as ChimeId; if (CHIMES[material]) onDropMaterial?.(index, material); }}
    >
      <span className="cord" />
      <span className="chime-motion"><ChimeShape id={id} /></span>
      {compose && <span className="hook-number">0{index + 1}</span>}
    </button>
  );
}

export function App() {
  const [mode, setMode] = useState<Mode>('room');
  const [active, setActive] = useState<ChimeId[]>(DEFAULT_ACTIVE);
  const [selected, setSelected] = useState<ChimeId | null>(null);
  const [sourceSlot, setSourceSlot] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [motion, setMotion] = useState<Record<number, number>>({ 0: -10, 1: 8, 2: -7, 3: 11 });
  const [muted, setMuted] = useState(initialMuted);
  const [audioReady, setAudioReady] = useState<'locked' | 'ready' | 'unavailable'>('locked');
  const [playing, setPlaying] = useState(false);
  const [gust, setGust] = useState(1);
  const [cameraView, setCameraView] = useState(0);
  const [seed, setSeed] = useState(17);
  const [purchaseState, setPurchaseState] = useState<PurchaseState>('idle');
  const [entitlements, setEntitlements] = useState<Record<string, boolean>>({});
  const firstInteraction = useRef(false);
  const resetTimers = useRef<number[]>([]);
  const title = useMemo(() => arrangementName(active), [active]);

  const clearMotionTimers = () => { for (const timer of resetTimers.current) window.clearTimeout(timer); resetTimers.current = []; };
  const runGust = () => {
    setGust((value) => value + 1);
    setCameraView((value) => (value + 1) % 6);
    setMotion({ 0: -16, 1: 13, 2: -11, 3: 17 });
    resetTimers.current.push(window.setTimeout(() => setMotion({ 0: -4, 1: 3, 2: -2, 3: 4 }), 1250));
    track('opening_gust');
  };

  const play = async (completion = false) => {
    setPlaying(true);
    runGust();
    const ok = await playWindPhrase(active, seed, muted, () => {
      setPlaying(false);
      if (completion) { setMode('complete'); track('arrangement_complete', { materials: active.length }); }
    });
    if (!ok) setAudioReady('unavailable');
  };

  const unlock = async () => {
    if (firstInteraction.current) return;
    firstInteraction.current = true;
    const ready = await unlockAudio();
    setAudioReady(ready ? 'ready' : 'unavailable');
    await play(false);
  };

  useEffect(() => {
    track('wind_room_enter');
    const onVisibility = () => {
      if (document.hidden) { stopAll(); setPlaying(false); track('wind_room_exit'); }
      else { firstInteraction.current = false; setAudioReady('locked'); setMode('room'); runGust(); }
    };
    document.addEventListener('visibilitychange', onVisibility);
    const offHost = onHostExit(() => { stopAll(); setPlaying(false); track('wind_room_exit'); });
    return () => { clearMotionTimers(); stopAll(); offHost(); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  useEffect(() => {
    if (mode !== 'packs') return;
    void getEntitlements().then(setEntitlements);
  }, [mode]);

  useEffect(() => {
    if (mode !== 'room' || focused !== null) return;
    const timer = window.setInterval(() => setCameraView((value) => (value + 1) % 6), 4200);
    return () => window.clearInterval(timer);
  }, [focused, mode]);

  const strike = (id: ChimeId, force: number, direction: number) => {
    const index = active.indexOf(id);
    if (index >= 0) {
      setFocused(index);
      setMotion((current) => ({ ...current, [index]: direction * (7 + force * 13) || 8 }));
      resetTimers.current.push(window.setTimeout(() => setMotion((current) => ({ ...current, [index]: 0 })), 700));
      resetTimers.current.push(window.setTimeout(() => setFocused(null), 1500));
    }
    strikeChime(id, force, direction, muted);
    track('first_chime_touch', { material: id });
  };

  const placeMaterial = (index: number, material = selected) => {
    if (!material) return;
    setActive((current) => current.map((id, slot) => slot === index ? material : id));
    setSelected(null);
    setSourceSlot(null);
    strikeChime(material, 0.42, index / 3 - 0.5, muted);
  };

  const handleHook = (index: number) => {
    if (selected) { placeMaterial(index); return; }
    if (sourceSlot === null) { setSourceSlot(index); return; }
    if (sourceSlot !== index) {
      setActive((current) => {
        const from = current[sourceSlot];
        const to = current[index];
        if (from === undefined || to === undefined) return current;
        const next = [...current];
        next[sourceSlot] = to;
        next[index] = from;
        return next;
      });
    }
    setSourceSlot(null);
  };

  const enterCompose = () => { setMode('compose'); setFocused(null); setSelected(null); setSourceSlot(null); track('compose_open'); };
  const toggleMute = async () => {
    const next = !muted;
    setMuted(next); persistMuted(next);
    if (!next) { const ready = await unlockAudio(); setAudioReady(ready ? 'ready' : 'unavailable'); }
  };
  const resolvedCameraView = mode === 'compose' ? 5 : focused === null ? cameraView : (FOCUS_VIEWS[focused] ?? cameraView);

  return (
    <main className={`wind-app mode-${mode}`} onPointerDownCapture={() => { void unlock(); }} onKeyDownCapture={() => { void unlock(); }}>
      <header className="topbar">
        <button className="back-control" onClick={() => setMode('room')} aria-label="Back to the room">‹</button>
        <button className="round-control" onClick={() => void toggleMute()} aria-label={muted ? 'Turn sound on' : 'Mute sound'} aria-pressed={muted}>
          {muted ? '×' : '♪'}
        </button>
      </header>

      <section className={`room-stage view-${resolvedCameraView} gust-${gust % 2}${playing ? ' is-playing' : ''}${focused === null ? '' : ` focus-${focused}`}`} data-camera-view={resolvedCameraView} aria-label="A summer window with hanging wind chimes">
        <div className="scene-camera" aria-hidden="true">
          <img className="scene-art" src={sceneArt} alt="" />
          <img className="scene-layer layer-curtain" src={sceneArt} alt="" />
          <img className="scene-layer layer-chimes" src={sceneArt} alt="" />
          <img className="scene-layer layer-hand" src={sceneArt} alt="" />
          <img className="scene-layer layer-ledge" src={sceneArt} alt="" />
          <img className="scene-layer layer-leaves" src={sceneArt} alt="" />
        </div>
        <div className="scene-depth" aria-hidden="true" />
        <div className="cube ceiling" /><div className="cube left-wall" /><div className="cube right-wall" />
        <div className="window-view">
          <div className="sun-disc" /><div className="cloud cloud-one" /><div className="cloud cloud-two" />
          <div className="distant-hill" /><div className="leaves leaves-left" /><div className="leaves leaves-right" />
          <div className="window-frame vertical" /><div className="window-frame horizontal" />
        </div>
        <div className="curtain curtain-left" /><div className="curtain curtain-right" />
        <div className="wind-lines" aria-hidden="true"><i /><i /><i /></div>
        <div className="rail" />
        <div className="chime-row">
          {active.map((id, index) => (
            <HangingChime key={`${index}-${id}`} id={id} index={index} focused={focused === index || sourceSlot === index} motion={motion[index] ?? 0} compose={mode === 'compose'} onStrike={strike} onReplace={handleHook} onDropMaterial={(slot, material) => placeMaterial(slot, material)} />
          ))}
        </div>
        <div className="sill"><div className="plant"><i /><i /><i /><b /></div><span className="sun-patch" /></div>
      </section>

      {mode === 'room' && (
        <nav className="room-actions" aria-label="Wind room actions">
          <button className="primary-action" onClick={enterCompose}>Compose <span>↗</span></button>
          <p>{audioReady === 'locked' ? 'Touch once for sound' : audioReady === 'unavailable' ? 'Sound unavailable' : title}</p>
        </nav>
      )}

      {mode === 'compose' && (
        <section className="compose-dock" aria-label="Compose wind chimes">
          <div className="compose-heading"><div><small>YOUR WIND</small><h1>{title}</h1></div><button onClick={() => setMode('room')} aria-label="Close compose">×</button></div>
          <p className="compose-help">{selected ? `${CHIMES[selected].shortLabel} selected. Choose a hook` : sourceSlot === null ? 'Choose a chime from the wooden ledge' : 'Choose another hook to swap'}</p>
          <div className="material-shelf" aria-label="Material shelf">
            {SPARE_CHIMES.map((id) => (
              <button key={id} draggable className={selected === id ? 'is-selected' : ''} onClick={() => { setSourceSlot(null); setSelected(id); strikeChime(id, 0.3, 0, muted); }} onDragStart={(event) => event.dataTransfer.setData('text/chime', id)} aria-pressed={selected === id} aria-label={CHIMES[id].label}>
                <span>{CHIMES[id].shortLabel}</span>
              </button>
            ))}
          </div>
          <button className="play-wind" onClick={() => void play(true)} disabled={playing}>{playing ? 'Wind is playing' : 'Play wind'}<span>♪</span></button>
        </section>
      )}

      {(mode === 'complete' || mode === 'done') && (
        <section className="completion-card" role="status">
          <small>{mode === 'done' ? 'SAVED IN THIS ROOM' : 'YOUR WIND PHRASE'}</small>
          <h1>{title}</h1>
          <div className="phrase-mark" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          {mode === 'complete' ? <>
            <button className="primary-action" onClick={() => { setSeed((value) => value + 11); enterCompose(); }}>Remix</button>
            <button className="text-action" onClick={() => setMode('done')}>Done</button>
            <button className="sets-action" onClick={() => { setMode('packs'); track('packs_open'); }}>Chime sets</button>
          </> : <button className="primary-action" onClick={() => { setMode('room'); setSeed(17); }}>Feel it again</button>}
        </section>
      )}

      {mode === 'packs' && (
        <section className="packs-sheet" role="dialog" aria-modal="true" aria-label="Chime sets">
          <button className="sheet-close" onClick={() => setMode('complete')} aria-label="Close chime sets">×</button>
          <small>CHIME SETS</small><h1>New weather,<br />new voices.</h1>
          <div className="pack-list">
            {PACKS.map((pack, index) => {
              const preview: ChimeId[] = index === 0 ? ['cast-iron', 'jade-tablets', 'smoke-glass', 'silver-tube'] : ['silver-tube', 'blue-ceramic', 'aqua-glass', 'stoneware-double'];
              return <article key={pack.id} className={`pack pack-${index + 1}`}>
                <div><small>PERMANENT SET</small><h2>{pack.name}</h2><p>{pack.note}</p></div>
                <div className="pack-actions">
                  <button onClick={() => void playWindPhrase(preview, 40 + index, muted)} aria-label={`Preview ${pack.name}`}>Preview</button>
                  <button disabled={entitlements[pack.id]} onClick={async () => {
                    setPurchaseState('purchasing');
                    const result = await purchasePack(pack.id);
                    setPurchaseState(result);
                    if (result === 'purchased') setEntitlements((current) => ({ ...current, [pack.id]: true }));
                    track('purchase_result', { result });
                  }} aria-label={entitlements[pack.id] ? `${pack.name} owned` : `Unlock ${pack.name}`}>{entitlements[pack.id] ? 'Owned' : purchaseState === 'purchasing' ? '…' : 'Unlock'}</button>
                </div>
              </article>;
            })}
          </div>
          {purchaseState === 'unavailable' && <p className="commerce-note">Purchases are available inside Eazo.</p>}
          {purchaseState === 'failed' && <p className="commerce-note">Purchase could not be completed.</p>}
          <button className="restore" onClick={async () => { const result = await restorePacks(); setPurchaseState(result ? 'purchased' : 'unavailable'); if (result) setEntitlements(result); }}>Restore purchases</button>
          <a className="source-link" href="/NOTICE.txt" target="_blank" rel="noreferrer">Source &amp; licenses</a>
        </section>
      )}
    </main>
  );
}
