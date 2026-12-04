import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Keyboard from '@/components/Keyboard';

export const metadata: Metadata = { title: 'Help', description: 'Shortcuts, installing, permissions, updates and removing Halodial.' };

const KEYS: [keys: React.ReactNode, does: string][] = [
  [<>Hold <kbd>⌘</kbd> while dragging a file</>, 'Opens the file dial under the pointer: File, Convert, Edit, Share.'],
  [<>Shake a file while dragging</>, 'Opens a new shelf beside it.'],
  [<>Tap with four fingers</>, 'Opens the launcher. Switch to three fingers in Settings.'],
  [<><kbd>✦D</kbd></>, 'Opens the launcher dial. ✦ is the Hyper key: hold Caps Lock (Settings › Keyboard). Without it: ⌃⌥Space.'],
  [<><kbd>✦V</kbd></>, 'Opens Clipboard History. Without the Hyper key: ⌃⌘V.'],
  [<><kbd>✦S</kbd></>, 'Opens a new, empty shelf. Without the Hyper key: ⌥⌘S.'],
  [<><kbd>⇧⌘2</kbd></>, 'Captures part of the screen.'],
  [<><kbd>⌥⌘C</kbd></>, 'Opens the file dial for the files selected in Finder.'],
  [<>Click the menu bar icon</>, 'Opens the control panel: Modes, switches, AI usage and live system numbers. Right-click for the menu.'],
];

const FAQ: [q: string, a: React.ReactNode][] = [
  ['What do I need to run Halodial?', 'A Mac with Apple silicon running macOS 14 Sonoma or later.'],
  ['macOS says Apple could not verify Halodial.', <>Halodial isn&apos;t notarized by Apple yet. Click Done, then open System Settings, go to Privacy &amp; Security, scroll down and click Open Anyway next to Halodial. You only do this once. The one-line install and Homebrew skip this step.</>],
  ['Does Halodial need any permissions?', <>Not for the dial, the shelf or the launcher. macOS asks the first time you use something that needs one: Accessibility for pasting from Clipboard History, the Hyper key, Dock clicks and smooth scrolling; Screen Recording for Capture; Automation for Finder&apos;s selection (<kbd>⌥⌘C</kbd>) and music; Notifications for Claude alerts. See <a href="/manual/getting-started/#permissions">Permissions</a>.</>],
  ['I use Raycast’s Hyper Key. Does it clash?', <>No. When Raycast&apos;s Hyper Key is on for Caps Lock, Halodial leaves the key to Raycast and listens for the ✦ shortcuts it sends. Keep <kbd>✦D</kbd>, <kbd>✦V</kbd> and <kbd>✦S</kbd> free in Raycast, or pick other keys in Settings › Keyboard.</>],
  ['Caps Lock stopped working.', <>With the Hyper key on, a quick press of Caps Lock still toggles it (Settings › Keyboard › Quick press). Quitting Halodial gives Caps Lock back completely.</>],
  ['How do I see my Claude limits?', <>Open the control panel&apos;s AI tab and click Connect Claude Code. Halodial adds a status line and a few hooks to Claude Code&apos;s settings; it never reads your sign-in, and nothing leaves your Mac. See <a href="/manual/ai/">AI usage &amp; Claude</a>.</>],
  ['Is my clipboard history stored anywhere?', <>Only in memory: it&apos;s gone when Halodial quits. Pinned items are saved on your Mac, and anything a password manager marks as concealed is never kept.</>],
  ['⇧⌘2 does nothing, or the capture is blank.', <>Capture needs Screen Recording: open System Settings &gt; Privacy &amp; Security &gt; Screen Recording and turn on Halodial, then reopen it. If another app (a screenshot tool) already uses <kbd>⇧</kbd><kbd>⌘</kbd><kbd>2</kbd>, Halodial offers a free shortcut; you can also pick one in Settings &gt; Capture.</>],
  ['Sliding a trackpad edge does nothing.', <>Turn it on in Settings &gt; Trackpad edges, and hold the key it shows (<kbd>⌃</kbd> Control at first) while you slide one finger up or down the very edge of the trackpad. Brightness works on the built-in display only. Like taps, edges are read through a part of macOS without a public interface.</>],
  ['The four-finger tap stopped working.', <>Taps are read through a part of macOS without a public interface, so a macOS update can break them. <kbd>✦D</kbd> always opens the launcher, and an update to Halodial will follow.</>],
  ["I can't hear the click.", 'Check that Click sound is on in Settings > General and that your Mac isn\'t muted. If the sound stopped after your Mac slept or you connected earbuds or headphones, update to 1.0.3 or later.'],
  ['How do I update?', <>Halodial checks once a day and installs new versions when you quit it. To check now, choose Check for Updates in the menu bar. With Homebrew, run <code>brew upgrade halodial</code>.</>],
  ['Can I convert from Terminal?', <>Yes. The <code>halodial</code> command inside the app runs any conversion or recipe: <code>halodial list photo.png</code> shows what can be done to a file, <code>halodial run image.to.webp *.png</code> runs one.</>],
  ['How do I remove Halodial?', <>Quit it from the menu bar and drag it from Applications to the Trash. To remove its settings too, delete <code>~/Library/Preferences/com.sarthak102.halodial.plist</code> and <code>~/Library/Logs/Halodial.log</code>. With Homebrew, <code>brew uninstall --zap --cask halodial</code> does all of it.</>],
];

export default function Help() {
  return (
    <>
      <PageHead title="Help." lede={<>Shortcuts, installing, permissions, updates, and removing Halodial if you need to. For how each part works, see the <a href="/manual/">manual</a>.</>} />
      <section className="section tight">
        <div className="wrap">
          <h2 className="sub-title" data-split>Shortcuts</h2>
          <Keyboard />
          <dl className="keys" data-rise>
            {KEYS.map(([k, d], i) => <div key={i}><dt>{k}</dt><dd>{d}</dd></div>)}
          </dl>
          <p className="note">Every key can be changed in Settings.</p>

          <h2 className="sub-title" data-split>Questions</h2>
          <div className="faq" data-rise>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<span className="faq-plus" aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <p className="note">Something else? Open an issue on <a href="https://github.com/Halodial/releases/issues">GitHub</a>.</p>
        </div>
      </section>
    </>
  );
}
