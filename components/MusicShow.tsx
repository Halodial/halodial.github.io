'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

// Real Halodial, recorded from the app itself at full Retina resolution, with real songs and their Apple Music
// animated covers (the lyrics clip uses a made-up song, so no real lyrics appear on the site).
type Shot = { name: string; caption: string; video: string; glow: string };
const SHOTS: Shot[] = [
  { name: 'Lock Screen', video: '/music/lock', glow: '#3d6fa8',
    caption: 'Lock your Mac and the song stays: its animated cover full screen, a big clock and the controls.' },
  { name: 'Desktop', video: '/music/desktop', glow: '#a873d6',
    caption: 'While it plays, your desktop becomes the song: the cover’s colours flowing behind your icons, its animated cover in the middle, and the song in your menu bar.' },
  { name: 'Lyrics', video: '/music/lyrics', glow: '#b8333a',
    caption: 'Timed lyrics light up word by word: full screen, in the players, the menu bar, the desktop and on the Lock Screen.' },
  { name: 'StandBy', video: '/music/standby', glow: '#9a6b52',
    caption: 'Leave the Mac for a few minutes while music plays and the screen becomes the song, with the time.' },
  { name: 'Players', video: '/music/players', glow: '#b8b04a',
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

/** The music section: real recordings in a window frame. Plays through the clips in order while on screen (the
 *  active tab fills as its clip plays); picking a tab jumps there. Reduce Motion: first frames only, no autoplay. */
export default function MusicShow() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);  // watched for being on screen (the section with its features is tall)
  const video = useRef<HTMLVideoElement>(null);
  const [i, setI] = useState(0);
  const [progress, setProgress] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(false);
  const shot = SHOTS[i];

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    if (frame.current) io.observe(frame.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    setProgress(0);
    if (onScreen && !still) v.play().catch(() => {}); else v.pause();
  }, [onScreen, still, i]);

  return (
    <div className="music-show" ref={root} style={{ ['--glow' as string]: shot.glow }}>
      <div className="music-window" ref={frame}>
        <div className="music-chrome" aria-hidden="true"><i /><i /><i /><span>{shot.name}</span></div>
        <div className="music-media">
          {!still && <span className="music-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />}
          <video key={shot.name} ref={video} src={`${shot.video}.mp4`} muted playsInline preload="auto" poster={`${shot.video}.webp`}
                 aria-label={`${shot.name}: ${shot.caption}`}
                 onTimeUpdate={e => { const v = e.currentTarget; if (v.duration) setProgress(v.currentTime / v.duration); }}
                 onEnded={() => setI(k => (k + 1) % SHOTS.length)}
                 onError={() => setI(k => (k + 1) % SHOTS.length)} />
        </div>
      </div>
      <div className="music-tabs" role="tablist" aria-label="Where Halodial shows your music">
        {SHOTS.map((s, k) => (
          <button key={s.name} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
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
