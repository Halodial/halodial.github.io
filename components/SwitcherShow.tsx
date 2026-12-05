'use client';
import { useEffect, useRef, useState } from 'react';

/* Home: the ⌘Tab window switcher ("Apps, then windows") with real macOS app icons and real window pictures,
   taken from Halodial's switcher-style captures of sample documents (public/switcher). Apps with no window show
   their icon, as the switcher does. It steps through apps and windows by itself; hover or click the desktop to
   drive it with Tab / ` / arrows. */

type Win = { title: string; img: string; w: number; h: number };
type App = { name: string; icon: string; wins: Win[] };

const shot = (title: string, img: string, w = 760, h = 475): Win => ({ title, img: `/switcher/win-${img}.webp`, w, h });
const APPS: App[] = [
  { name: 'TextEdit', icon: 'textedit', wins: [shot('Trip plan.txt', 'trip-plan'), shot('Groceries.txt', 'groceries'), shot('Reading notes.txt', 'reading-notes')] },
  { name: 'Terminal', icon: 'terminal', wins: [shot('calendar', 'calendar', 760, 477), shot('notes', 'notes-folder', 760, 477)] },
  { name: 'Preview', icon: 'preview', wins: [shot('Wallpaper.jpg', 'wallpaper', 760, 484)] },
  { name: 'Calculator', icon: 'calculator', wins: [shot('Calculator', 'calculator', 428, 760)] },
  { name: 'Safari', icon: 'safari', wins: [] },
  { name: 'Finder', icon: 'finder', wins: [] },
];

export default function SwitcherShow() {
  const [app, setApp] = useState(1);
  const [win, setWin] = useState(0);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  // by itself: next window of the app, then the next app
  useEffect(() => {
    if (!auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      setWin((w) => {
        if (w + 1 < APPS[app].wins.length) return w + 1;  // (an app with no window just moves on)
        setApp((a) => (a + 1) % APPS.length);
        return 0;
      });
    }, 1600);
    return () => clearInterval(t);
  }, [auto, app]);

  const moveApp = (by: number) => { setApp((a) => (a + by + APPS.length) % APPS.length); setWin(0); };
  const moveWin = (by: number) => { const n = APPS[app].wins.length; if (n) setWin((w) => (w + by + n) % n); };

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === 'Tab' || k === 'ArrowRight') { e.preventDefault(); setAuto(false); moveApp(e.shiftKey ? -1 : 1); }
    else if (k === 'ArrowLeft') { e.preventDefault(); setAuto(false); moveApp(-1); }
    else if (k === '`' || k === 'ArrowDown') { e.preventDefault(); setAuto(false); moveWin(1); }
    else if (k === 'ArrowUp') { e.preventDefault(); setAuto(false); moveWin(-1); }
  };

  const a = APPS[app];
  return (
    <div className="sw-show" data-rise>
      <div ref={root} className="sw-desk" tabIndex={0} onKeyDown={onKey} onClick={() => { setAuto(false); root.current?.focus(); }}
           aria-label="A demo of the window switcher. Tab or the arrows move between apps, ` or up and down between windows.">
        <div className="sw-bar" role="listbox" aria-label="Apps">
          {APPS.map((p, i) => (
            <span key={p.name} role="option" aria-selected={i === app} className={i === app ? 'on' : ''}
                  onMouseEnter={() => { setAuto(false); setApp(i); setWin(0); }}>
              <img className="sw-icon" src={`/switcher/icon-${p.icon}.webp`} alt={p.name} width={44} height={44} draggable={false} />
              {p.wins.length > 1 && <em>{p.wins.length}</em>}
            </span>
          ))}
        </div>
        <p className="sw-name">{a.name}</p>
        <div className="sw-wins">
          {a.wins.map((w, i) => (
            <figure key={w.title} className={i === win ? 'on' : ''} onMouseEnter={() => { setAuto(false); setWin(i); }}>
              <div className="sw-frame"><img src={w.img} alt={`${a.name} window: ${w.title}`} width={w.w} height={w.h} draggable={false} /></div>
              <figcaption>{w.title}</figcaption>
            </figure>
          ))}
          {a.wins.length === 0 && (
            <figure className="on empty">
              <div className="sw-frame"><img className="sw-none" src={`/switcher/icon-${a.icon}.webp`} alt="" width={64} height={64} /></div>
              <figcaption>No open window</figcaption>
            </figure>
          )}
        </div>
        <div className="sw-keys" aria-hidden="true">
          <span><kbd>Tab</kbd><kbd>←</kbd><kbd>→</kbd>App</span>
          <span><kbd>`</kbd><kbd>↑</kbd><kbd>↓</kbd>Window</span>
          <span><kbd>F</kbd>Search</span>
          <span><kbd>W</kbd>Close it</span>
          <span><kbd>M</kbd>Minimise</span>
          <span><kbd>Q</kbd>Quit app</span>
        </div>
      </div>
      <ul className="sw-points">
        <li><b>Every window on ⌘Tab.</b> Not just every app: pick the exact window, see it before you switch.</li>
        <li><b>Close, minimise or quit</b> without letting go of ⌘.</li>
        <li><b>Type to find.</b> Press F and type an app or window name.</li>
        <li><b>Dock previews.</b> Rest on a Dock icon to see its windows; click one, or close it from there.</li>
        <li><b>Cut and paste in Finder.</b> ⌘X, then ⌘V moves the files.</li>
      </ul>
    </div>
  );
}
