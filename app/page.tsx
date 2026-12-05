import HeroDial from '@/components/HeroDial';
import TryCard from '@/components/TryCard';
import SectionHead from '@/components/SectionHead';
import EdgeSlide from '@/components/EdgeSlide';
import CaptureShow from '@/components/CaptureShow';
import SwitcherShow from '@/components/SwitcherShow';
import MusicShow from '@/components/MusicShow';
import Bento from '@/components/Bento';
import MacShow from '@/components/MacShow';
import SlotTour from '@/components/SlotTour';
import PrivateRing from '@/components/PrivateRing';
import CopyCommand from '@/components/CopyCommand';
import { DownloadIcon } from '@/components/Icon';
import { DMG, RELEASES } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="hero-kicker">A dial for your Mac</p>
          <h1>Everything you do with a file, <span className="soft">one flick away.</span></h1>
          <p className="lede">Halodial opens under your pointer. Drag a file, hold <kbd>⌘</kbd>, and convert, edit, share or file it without opening another app.</p>
          <div className="cta">
            <a className="btn" href={DMG}><DownloadIcon />Download for Mac</a>
            <a className="btn ghost" href="/try/">Try it in your browser</a>
          </div>
          <p className="meta">Free during early access. Apple silicon, macOS 14 or later.</p>
        </div>
        <HeroDial />
      </section>

      <section id="slots" className="section">
        <div className="wrap">
          <SectionHead title="One dial." soft="Four slots, every file." href="/try/" link="Try it" />
          <SlotTour />
        </div>
      </section>

      <section id="edges" className="section">
        <div className="wrap">
          <SectionHead title="Slide the edges." soft="Volume and brightness, by feel." />
          <EdgeSlide />
        </div>
      </section>

      <section id="capture" className="section">
        <div className="wrap">
          <SectionHead title="Capture anything." soft="Pictures and recordings." href="/manual/recording/" link="Recording" />
          <CaptureShow />
        </div>
      </section>

      <section id="windows" className="section">
        <div className="wrap">
          <SectionHead title="Every window, one key." soft="⌘Tab, the Dock and Finder." href="/manual/controls/" link="How it works" />
          <SwitcherShow />
        </div>
      </section>

      <section id="music" className="section">
        <div className="wrap">
          <SectionHead title="Your music, everywhere." soft="Spotify and Music." />
          <MusicShow />
        </div>
      </section>

      <section id="mac" className="section">
        <div className="wrap">
          <SectionHead title="Your Mac, one click." soft="From the menu bar." href="/manual/control-panel/" link="How it works" />
          <MacShow />
        </div>
      </section>

      <section id="try" className="section">
        <div className="wrap">
          <TryCard />
        </div>
      </section>

      <section id="features" className="section">
        <div className="wrap">
          <SectionHead title="Small tools," soft="kept where your hands are." href="/try/" link="Full playground" />
          <Bento />
        </div>
      </section>

      <section className="section private">
        <div className="wrap">
          <PrivateRing>
            <h2>Your files never leave your Mac.</h2>
            <p className="lede">Every conversion runs on your Mac, using the encoders built into macOS and into Halodial. There&apos;s nothing to sign in to and nothing that watches what you do.</p>
            <ul className="facts"><li>No account</li><li>No uploads</li><li>No tracking</li><li>Works offline</li></ul>
            <a className="text-link" href="/privacy/">Read the privacy page</a>
          </PrivateRing>
        </div>
      </section>

      <section className="section download" id="download">
        <div className="wrap split">
          <div>
            <img className="app-icon" src="/assets/icon-256.png" alt="" width={96} height={96} />
            <h2 className="section-title" data-split>Free during <span className="soft">early access.</span></h2>
            <p className="lede">For Macs with Apple silicon running macOS 14 Sonoma or later. Halodial keeps itself up to date. The one-line install skips the macOS approval step.</p>
            <div className="cta">
              <a className="btn" href={DMG}><DownloadIcon />Download .dmg</a>
              <a className="btn ghost" href={RELEASES}>All versions</a>
            </div>
          </div>
          <div className="install" data-rise>
            <div className="opt">
              <div className="opt-head"><h3>Install with one line</h3><span className="tag">No prompts</span></div>
              <p>Paste this into Terminal. It downloads Halodial, checks its signature, puts it in Applications and opens it, with nothing to approve.</p>
              <CopyCommand command="curl -fsSL https://halodial.github.io/install.sh | sh" />
            </div>
            <div className="opt">
              <div className="opt-head"><h3>Or with Homebrew</h3><span className="tag">No prompts</span></div>
              <CopyCommand command="brew tap halodial/tap && brew trust halodial/tap && brew install --cask halodial" />
            </div>
            <details className="opt">
              <summary><h3>Or download the disk image</h3><span className="more">One approval in System Settings</span></summary>
              <ol className="steps">
                <li><b>Drag Halodial to Applications</b><span>Open Halodial.dmg and drag the Halodial icon onto the Applications folder.</span></li>
                <li><b>Open it once</b><span>macOS says Apple could not verify Halodial, because Halodial isn&apos;t notarized by Apple yet. Click Done.</span></li>
                <li><b>Choose Open Anyway</b><span>In System Settings, open Privacy &amp; Security, scroll down and click Open Anyway next to Halodial, then confirm. You only do this once.</span></li>
              </ol>
            </details>
            <p className="after">Whichever way you choose, a short welcome shows the three ways in. Halodial then waits in the menu bar (and in the Dock, if you turn that on), and updates arrive by themselves. Stuck? See <a href="/help/">Help</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
