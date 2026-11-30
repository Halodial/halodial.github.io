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
  ['music', 'Spotify, Music, YouTube', 'Follows whatever is playing.'],
  ['headphones', 'Sound output', 'AirPods battery and listening modes.'],
  ['clock', 'StandBy', 'An idle Mac becomes the song.'],
  ['battery', 'Light on battery', 'About 2% CPU while it plays.'],
];

/** The music section: real recordings in a window frame. Plays through the clips in order while on screen; picking
 *  a tab jumps there. Clips crossfade: the next one loads hidden on top of the current one and fades in once it is
 *  actually playing, then the old one is dropped (swapping a single <video> flashed its poster / a blank frame).
 *  Reduce Motion: first frames only, no autoplay, no fade. */
type Layer = { key: number; i: number; ready: boolean };

export default function MusicShow() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);  // watched for being on screen (the section with its features is tall)
  const media = useRef<HTMLDivElement>(null);
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);  // the pause on a clip's last frame
  const [i, setI] = useState(0);
  const [layers, setLayers] = useState<Layer[]>([{ key: 0, i: 0, ready: false }]);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(false);
  const shot = SHOTS[i];

  useEffect(() => () => { if (hold.current) clearTimeout(hold.current); }, []);

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    if (frame.current) io.observe(frame.current);
    return () => io.disconnect();
  }, []);

  /** Goes to a clip: a new layer on top (the current one keeps playing underneath until the new one is ready). */
  const go = (n: number) => {
    if (hold.current) { clearTimeout(hold.current); hold.current = null; }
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

  const ready = (key: number) => {
    setLayers(ls => ls.map(l => (l.key === key ? { ...l, ready: true } : l)));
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
                     onPlaying={() => { if (!l.ready) ready(l.key); }}
                     onLoadedData={e => { if (still && !l.ready) { e.currentTarget.pause(); ready(l.key); } }}
                     onEnded={() => {  // rest on the last frame for a moment, then fade to the next clip
                       if (!top) return;
                       if (hold.current) clearTimeout(hold.current);
                       hold.current = setTimeout(() => go((l.i + 1) % SHOTS.length), 1000);
                     }}
                     onError={() => { if (top) go((l.i + 1) % SHOTS.length); }} />
            );
          })}
        </div>
      </div>
      <div className="music-tabs" role="tablist" aria-label="Where Halodial shows your music">
        {SHOTS.map((s, k) => (
          <button key={s.name} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => go(k)}>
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
