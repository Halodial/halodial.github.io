'use client';
import { useEffect, useRef, useState } from 'react';

/* Home: the ⌘Tab window switcher ("Apps, then windows"), with sample apps and windows drawn in CSS (no real
   screenshots: the switcher shows people's own windows). It steps through apps and windows by itself; hover or
   click a desktop to drive it with Tab / ` / arrows. */

type Win = { title: string; look: 'code' | 'web' | 'doc' | 'music' | 'term' | 'mail' | 'files' };
type App = { name: string; glyph: string; bg: string; ink?: string; wins: Win[] };

const APPS: App[] = [
  { name: 'Browser', glyph: '◎', bg: '#3E7BFA', wins: [{ title: 'Release notes', look: 'web' }, { title: 'Docs: getting started', look: 'web' }] },
  { name: 'Code', glyph: '‹›', bg: '#1F6FEB', wins: [{ title: 'app.swift', look: 'code' }, { title: 'README.md', look: 'code' }, { title: 'tests.swift', look: 'code' }] },
  { name: 'Notes', glyph: '✎', bg: '#F5C451', ink: '#3B2B00', wins: [{ title: 'Trip packing list', look: 'doc' }] },
  { name: 'Music', glyph: '♪', bg: '#FA586A', wins: [{ title: 'Now playing', look: 'music' }] },
  { name: 'Terminal', glyph: '$', bg: '#26292E', wins: [{ title: 'build — zsh', look: 'term' }, { title: 'server — zsh', look: 'term' }] },
  { name: 'Mail', glyph: '✉', bg: '#2F9BF7', wins: [{ title: 'Inbox', look: 'mail' }] },
  { name: 'Files', glyph: '▤', bg: '#56A8F5', wins: [{ title: 'Downloads', look: 'files' }] },
];

const lines = (ws: number[], colour: string) =>
  ws.map((w, i) => <i key={i} style={{ width: `${w}%`, background: colour }} />);

function Picture({ look }: { look: Win['look'] }) {
  switch (look) {
    case 'code': return <div className="sw-pic code"><aside />{<div>{lines([46, 70, 34, 80, 58, 40, 66], '#7AA2F7')}</div>}</div>;
    case 'term': return <div className="sw-pic term"><div>{lines([62, 40, 78, 30, 55], '#8FE3A2')}</div></div>;
    case 'web': return <div className="sw-pic web"><header /><b /><div>{lines([60, 44, 52], '#C9CED6')}</div></div>;
    case 'doc': return <div className="sw-pic doc"><b /><div>{lines([90, 82, 86, 40, 74], '#D6D2C8')}</div></div>;
    case 'music': return <div className="sw-pic music"><b /><div>{lines([80, 55, 65], '#3A3A3A')}</div></div>;
    case 'mail': return <div className="sw-pic mail"><aside />{<div>{lines([88, 70, 92, 64, 80], '#C9CED6')}</div>}</div>;
    case 'files': return <div className="sw-pic files"><aside /><div className="grid">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div></div>;
  }
}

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
        if (w + 1 < APPS[app].wins.length) return w + 1;
        setApp((a) => (a + 1) % APPS.length);
        return 0;
      });
    }, 1600);
    return () => clearInterval(t);
  }, [auto, app]);

  const moveApp = (by: number) => { setApp((a) => (a + by + APPS.length) % APPS.length); setWin(0); };
  const moveWin = (by: number) => setWin((w) => (w + by + APPS[app].wins.length) % APPS[app].wins.length);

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
              <span className="sw-icon" style={{ background: p.bg, color: p.ink ?? '#fff' }}>{p.glyph}</span>
              {p.wins.length > 1 && <em>{p.wins.length}</em>}
            </span>
          ))}
        </div>
        <p className="sw-name">{a.name}</p>
        <div className="sw-wins">
          {a.wins.map((w, i) => (
            <figure key={w.title} className={i === win ? 'on' : ''} onMouseEnter={() => { setAuto(false); setWin(i); }}>
              <div className="sw-frame"><span className="sw-dots"><i /><i /><i /></span><Picture look={w.look} /></div>
              <figcaption>{w.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="sw-keys" aria-hidden="true">
          <span><kbd>Tab</kbd><kbd>←</kbd><kbd>→</kbd>App</span>
          <span><kbd>`</kbd><kbd>↑</kbd><kbd>↓</kbd>Window</span>
          <span><kbd>W</kbd>Close it</span>
          <span><kbd>M</kbd>Minimise</span>
          <span><kbd>Q</kbd>Quit app</span>
        </div>
      </div>
      <ul className="sw-points">
        <li><b>Every window on ⌘Tab.</b> Not just every app: pick the exact window, see it before you switch.</li>
        <li><b>Close, minimise or quit</b> without letting go of ⌘.</li>
        <li><b>Dock previews.</b> Rest on a Dock icon to see its windows; click one, or close it from there.</li>
        <li><b>Cut and paste in Finder.</b> ⌘X, then ⌘V moves the files.</li>
      </ul>
    </div>
  );
}
