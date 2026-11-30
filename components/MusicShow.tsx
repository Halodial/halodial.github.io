'use client';
import { useEffect, useRef, useState } from 'react';

// a made-up song for the demo (no real artist's artwork or words on the site)
const LINES = [
  'Slow rain on the window',
  'Your name in the light',
  'Stay a little longer',
  'Till the city sleeps tonight',
];
const STEPS = [
  ['Desktop', 'While it plays, your desktop becomes the song: its colours flowing behind your icons, at the song’s pace.'],
  ['Lyrics', 'Timed lyrics light up word by word, on the desktop, in the menu bar, full screen and on the Lock Screen.'],
  ['Lock Screen', 'Lock your Mac and the song is still there, with a big clock and the controls.'],
  ['In the dial', 'Open the launcher’s Music ring: the cover in the hub, the song round the rim. Circle to seek.'],
] as const;

/** Music, played out on a little Mac desktop: a grainy gradient in the cover's colours flowing behind the icons,
 *  the cover in the middle, lyrics lighting word by word, the menu bar pill and the mini player. The steps cycle
 *  only while it's on screen; Reduce Motion shows one still frame with the steps as plain text. */
export default function MusicShow() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [line, setLine] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStill(mq.matches);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!onScreen || still) return;
    const s = setInterval(() => setStep(v => (v + 1) % STEPS.length), 5200);
    const l = setInterval(() => setLine(v => (v + 1) % LINES.length), 2600);
    return () => { clearInterval(s); clearInterval(l); };
  }, [onScreen, still]);

  const words = LINES[line].split(' ');
  return (
    <div className={`music-show${onScreen && !still ? ' playing' : ''}`} ref={root} data-step={step}>
      <div className="music-screen" aria-hidden="true">
        <div className="music-field"><i /><i /><i /><i /></div>
        <svg className="music-grain" width="100%" height="100%"><filter id="mgrain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0" /></filter><rect width="100%" height="100%" filter="url(#mgrain)" /></svg>
        <div className="music-bar">
          <span className="music-dot" />
          <span className="music-pill"><span className="music-mini-art" />{step === 1 ? LINES[line] : 'Saltwater · Nila'}<span className="music-wave"><i /><i /><i /><i /></span></span>
        </div>
        <div className="music-icons"><i /><i /><i /></div>
        {step === 2 ? (
          <div className="music-lock">
            <div className="music-clock">9:41</div>
            <div className="music-card"><b>Saltwater</b><span>Nila</span><div className="music-progress"><i /></div></div>
          </div>
        ) : step === 3 ? (
          <div className="music-dial">
            <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" className="dial-disc" />
              {[0, 1, 2, 3, 4, 5].map(k => <path key={k} className={`dial-tile${k === 1 ? ' lit' : ''}`} d={sector(k)} />)}
              <circle cx="100" cy="100" r="96" className="dial-rim" />
              <circle cx="100" cy="100" r="96" className="dial-progress" pathLength="100" />
            </svg>
            <div className="music-hub"><span className="music-art small" /><b>Saltwater</b></div>
          </div>
        ) : (
          <div className="music-centre">
            <span className="music-art" />
            <b>Saltwater</b><span>Nila</span>
            <p className="music-lyric" key={line}>{words.map((w, i) => <span key={i} style={{ animationDelay: `${i * 0.32}s` }}>{w} </span>)}</p>
          </div>
        )}
        <div className="music-player"><span className="music-mini-art" /><span><b>Saltwater</b><em>Nila</em></span><span className="music-ctl">❚❚ ▶▶</span></div>
      </div>
      <ol className="cap-steps music-steps">
        {STEPS.map(([t], i) => <li key={t} className={i === step ? 'on' : ''}><button type="button" onClick={() => setStep(i)}>{t}</button></li>)}
      </ol>
      <p className="music-caption" aria-live="polite">{STEPS[step][1]}</p>
    </div>
  );
}

/** One of six dial tiles round the hub (the app's dial, simplified). */
function sector(k: number) {
  const a0 = (-90 + k * 60 + 3) * Math.PI / 180, a1 = (-90 + (k + 1) * 60 - 3) * Math.PI / 180, r0 = 40, r1 = 86;
  const p = (r: number, a: number) => `${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
  return `M${p(r0, a0)} L${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}
