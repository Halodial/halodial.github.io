'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

// Real Halodial, recorded from the app itself at full Retina resolution, with real songs and their Apple Music
// animated covers (the lyrics clip uses a made-up song, so no real lyrics appear on the site).
type Shot = { name: string; caption: string; video: string; glow: string };
const SHOTS: Shot[] = [
  { name: 'Lock Screen', video: '/music/lock-v3', glow: '#3d6fa8',
    caption: 'Lock your Mac and the song stays: its animated cover full screen, a big clock and the controls.' },
  { name: 'Desktop', video: '/music/desktop-v3', glow: '#a873d6',
    caption: 'While it plays, your desktop becomes the song: the cover’s colours flowing behind your icons, its animated cover in the middle, and the song in your menu bar.' },
  { name: 'Lyrics', video: '/music/lyrics-v3', glow: '#3a5a7a',
    caption: 'Timed lyrics light up word by word: full screen, in the players, the menu bar, the desktop and on the Lock Screen.' },
  { name: 'StandBy', video: '/music/standby-v3', glow: '#9a6b52',
    caption: 'Leave the Mac for a few minutes while music plays and the screen becomes the song, with the time.' },
  { name: 'Players', video: '/music/players-v3', glow: '#b8b04a',
    caption: 'A full player and a menu bar pill, a slim mini player that tucks into a screen edge, and a widget for your desktop.' },
];

const FEATURES: [icon: string, title: string, line: string][] = [
  ['lock', 'Lock Screen', 'The song, a big clock and the controls.'],
  ['desktop', 'Living desktop', 'The cover’s colours, flowing behind your icons.'],
  ['quote', 'Timed lyrics', 'Word by word, everywhere it plays.'],
  ['play-circle', 'Animated covers', 'Apple Music’s moving artwork.'],
  ['music', 'Spotify and Music', 'Follows whichever is playing.'],
  ['headphones', 'Sound output', 'AirPods battery and listening modes.'],
  ['clock', 'StandBy', 'An idle Mac becomes the song.'],
  ['battery', 'Light on battery', 'About 2% CPU while it plays.'],
];

/** The music section: real recordings in a window frame. Plays through the clips in order while on screen; picking
 *  a tab jumps there. Clips crossfade: the next one loads hidden on top of the current one and fades in once it is
 *  actually playing, then the old one is dropped (swapping a single <video> flashed its poster / a blank frame).
 *  Reduce Motion: first frames only, no autoplay, no fade. */
type Layer = { key: number; i: number; ready: boolean };
const LEAD = 2;  // seconds before a clip ends that the next one starts (its load + the 0.9 s fade)

export default function MusicShow() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);  // watched for being on screen (the section with its features is tall)
  const media = useRef<HTMLDivElement>(null);
  const advanced = useRef(-1);  // the layer that has already started the next clip (timeupdate fires often)
  const [i, setI] = useState(0);
  const [layers, setLayers] = useState<Layer[]>([{ key: 0, i: 0, ready: false }]);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(false);
  // what's on screen: the pill, caption, title and glow move when the next clip starts fading in, not when it's asked
  // for (the pill used to jump first and the video followed a moment later)
  const [shown, setShown] = useState(0);
  const shot = SHOTS[shown];

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    if (frame.current) io.observe(frame.current);
    return () => io.disconnect();
  }, []);

  // while a clip plays, the next one downloads into the browser's cache, so the handover never waits on the network
  // (an 8 MB clip took longer than the lead on a normal connection: the current clip froze on its last frame)
  const fetched = useRef(new Set<number>());
  useEffect(() => {
    const n = (i + 1) % SHOTS.length;
    if (!onScreen || still || fetched.current.has(n)) return;
    fetched.current.add(n);
    fetch(`${SHOTS[n].video}.mp4`).then(r => r.blob()).catch(() => fetched.current.delete(n));
  }, [i, onScreen, still]);

  /** Goes to a clip: a new layer on top (the current one keeps playing underneath until the new one is ready). */
  const go = (n: number) => {
    if (n === i) return;
    setI(n);
    setLayers(ls => [...ls.filter(l => l.ready).slice(-1), { key: (ls[ls.length - 1]?.key ?? 0) + 1, i: n, ready: false }]);
  };

  // only the top clip plays; it starts when the section is on screen
  useEffect(() => {
    const vids = Array.from(media.current?.querySelectorAll('video') ?? []);
    vids.forEach((v, k) => {
      const top = k === vids.length - 1;
      if (top && onScreen && !still) v.play().catch(() => {});
      else if (top) v.pause();
    });
  }, [onScreen, still, layers]);

  const ready = (key: number, clip: number) => {
    setShown(clip);
    setLayers(ls => ls.map(x => (x.key === key ? { ...x, ready: true } : x)));
    // once the fade has finished, the clips underneath go
    setTimeout(() => setLayers(ls => { const at = ls.findIndex(l => l.key === key); return at > 0 ? ls.slice(at) : ls; }), 1000);
  };

  return (
    <div className="music-show" ref={root} style={{ ['--glow' as string]: shot.glow }}>
      <div className="music-window" ref={frame}>
        <div className="music-chrome" aria-hidden="true"><i /><i /><i /><span>{shot.name}</span></div>
        <div className="music-media" ref={media}>
          {layers.map((l, k) => {
            const s = SHOTS[l.i], top = k === layers.length - 1;
            return (
              <video key={l.key} src={`${s.video}.mp4`} muted playsInline preload="auto"
                     poster={still || l.key === 0 ? `${s.video}.webp` : undefined}
                     className={l.ready || still || l.key === 0 ? 'shown' : ''}
                     aria-hidden={!top} aria-label={top ? `${s.name}: ${s.caption}` : undefined}
                     onPlaying={() => { if (!l.ready) ready(l.key, l.i); }}
                     onLoadedData={e => { if (still && !l.ready) { e.currentTarget.pause(); ready(l.key, l.i); } }}
                     // the next clip starts while this one is still moving, like a tab click: it loads and fades in
                     // over the last moments (holding the last frame, then loading, read as a stall)
                     onTimeUpdate={e => {
                       const v = e.currentTarget;
                       if (!top || still || advanced.current === l.key || !(v.duration - v.currentTime < LEAD)) return;
                       advanced.current = l.key;
                       go((l.i + 1) % SHOTS.length);
                     }}
                     onEnded={() => { if (top && advanced.current !== l.key) { advanced.current = l.key; go((l.i + 1) % SHOTS.length); } }}
                     onError={() => { if (top) go((l.i + 1) % SHOTS.length); }} />
            );
          })}
        </div>
      </div>
      <div className="music-tabs" role="tablist" aria-label="Where Halodial shows your music">
        {SHOTS.map((s, k) => (
          <button key={s.name} role="tab" aria-selected={k === shown} className={k === shown ? 'on' : ''} onClick={() => go(k)}>
            {s.name}
          </button>
        ))}
      </div>
      <p className="music-caption" aria-live="polite">{shot.caption}</p>
      <ul className="music-features">
        {FEATURES.map(([icon, title, line]) => (
          <li key={title}><span className="mf-icon"><Icon name={icon} size={20} /></span><b>{title}</b><span>{line}</span></li>
        ))}
      </ul>
    </div>
  );
}
