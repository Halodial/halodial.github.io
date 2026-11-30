import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';

export const metadata: Metadata = { title: 'Privacy', description: 'What Halodial and this website do, and do not do, with your data.' };

export default function Privacy() {
  return (
    <>
      <PageHead title="Your files stay on your Mac." lede="Halodial has no account, no servers of its own and no analytics. Here is everything it connects to, and why." />
      <section className="section tight">
        <div className="wrap"><div className="prose" data-rise>
          <h2>The app</h2>
          <p>Every conversion, edit and shelf happens on your Mac, using the encoders built into macOS and into Halodial. Your files are never uploaded, and nothing records what you do with them.</p>
          <p>Once a day Halodial checks GitHub for a new version, by downloading a small update feed from the Halodial releases page. Updates are signed, and Halodial checks the signature before installing one. You can turn the daily check off in Settings and use Check for Updates in the menu bar instead.</p>
          <p>Your settings stay in Halodial&apos;s preferences on your Mac. Halodial keeps a short log of its own errors in your Library&apos;s Logs folder, which never leaves your Mac.</p>

          <h2>Music</h2>
          <p>The music players are off until you turn one on. Then Halodial reads what Music, Spotify or your browser is playing, on your Mac. To fill in what the apps don&apos;t share, it looks things up:</p>
          <ul>
            <li><strong>Lyrics</strong> come from LRCLIB (lrclib.net), which receives the song&apos;s title, artist, album and length. Turn it off in Settings › Music.</li>
            <li><strong>Large covers and Apple Music links</strong> come from Apple&apos;s iTunes Search, which receives the title and artist. Turn it off in Settings › Music.</li>
            <li><strong>YouTube covers</strong> are the video&apos;s thumbnail, loaded from YouTube&apos;s image server (i.ytimg.com).</li>
            <li><strong>Animated covers</strong>: for albums with Apple Music&apos;s moving artwork, Halodial reads the album&apos;s public page on music.apple.com and plays the looping video from Apple&apos;s servers. Turn it off in Settings › Music.</li>
            <li><strong>Last.fm and Discord</strong> receive what you play only if you connect them. Your Last.fm keys stay in your Mac&apos;s Keychain.</li>
          </ul>
          <p>The live waveform and the desktop&apos;s pace listen to how loud the Mac is playing, on your Mac. Nothing is recorded or kept. Lyric translations are made on your Mac by macOS.</p>

          <h2>Permissions</h2>
          <p>The dial, the shelf and the launcher need no permissions. macOS asks once if you use the shortcut that opens the dial for the files selected in Finder (so Halodial can read the selection), or the Dark Mode switch in the launcher.</p>
          <p>Capture needs Screen Recording, which the music features also use to hear how loud the Mac is playing. A music player asks once to control Music, Spotify or your browser. Showing your AirPods&apos; battery asks for Bluetooth.</p>

          <h2>This website</h2>
          <p>This site has no analytics, no cookies and no trackers, and its fonts are served from the site itself. It is hosted on GitHub Pages, and downloads come from GitHub, which keeps its own server logs under GitHub&apos;s privacy statement.</p>

          <h2>Questions</h2>
          <p>Open an issue on <a href="https://github.com/Halodial/releases/issues">GitHub</a>.</p>
          <p className="note">Last updated 30 November 2026.</p>
        </div></div>
      </section>
    </>
  );
}
