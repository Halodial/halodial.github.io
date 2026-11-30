'use client';
import { useEffect, useRef, useState } from 'react';

// Real Halodial, recorded from the app itself with real songs and their Apple Music animated covers (the lyrics clip
// uses a made-up song, so no real lyrics appear on the site).
type Shot = { name: string; caption: string; still: string; video?: string };
const SHOTS: Shot[] = [
  { name: 'Desktop', caption: 'While it plays, your desktop becomes the song: a grainy gradient in the cover’s own colours behind your icons, and Apple Music’s animated cover when the album has one. Play and next on hover.',
    still: '/music/desktop-poster.webp', video: '/music/desktop' },
  { name: 'Lyrics', caption: 'Timed lyrics light up word by word: full screen, in the players, the menu bar, the desktop and on the Lock Screen.',
    still: '/music/lyrics-poster.webp', video: '/music/lyrics' },
  { name: 'Lock Screen', caption: 'Lock your Mac and the song stays: the cover full screen (Apple Music’s animated covers play too), a big clock and the controls.',
    still: '/music/lock.webp' },
  { name: 'StandBy', caption: 'Leave the Mac for a few minutes while music plays and the screen becomes the song, with the time and the words.',
    still: '/music/standby.webp' },
  { name: 'Players', caption: 'A full player and a menu bar pill, a slim mini player that tucks into a screen edge, and a widget for your desktop.',
    still: '/music/player.webp' },
];

/** The music section: real recordings of Halodial in a window frame, one tab per place it lives. Videos play only
 *  while the section is on screen; with Reduce Motion they stay on their first frame. */
export default function MusicShow() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [i, setI] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [still, setStill] = useState(false);
  const shot = SHOTS[i];

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (onScreen && !still) v.play().catch(() => {}); else v.pause();
  }, [onScreen, still, i]);

  return (
    <div className="music-show" ref={root}>
      <div className="music-window">
        <div className="music-chrome" aria-hidden="true"><i /><i /><i /></div>
        <div className="music-media">
          {shot.video && !still ? (
            <video key={shot.name} ref={video} muted loop playsInline preload="metadata" poster={shot.still}
                   aria-label={`${shot.name}: ${shot.caption}`}>
              <source src={`${shot.video}.webm`} type="video/webm" />
              <source src={`${shot.video}.mp4`} type="video/mp4" />
            </video>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={shot.name} src={shot.still} alt={`${shot.name}: ${shot.caption}`} loading="lazy" />
          )}
        </div>
      </div>
      <div className="music-tabs" role="tablist" aria-label="Where Halodial shows your music">
        {SHOTS.map((s, k) => (
          <button key={s.name} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{s.name}</button>
        ))}
      </div>
      <p className="music-caption" aria-live="polite">{shot.caption}</p>
    </div>
  );
}
