import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import { RELEASES } from '@/components/Footer';

export const metadata: Metadata = { title: "What's new", description: 'Every Halodial release and what changed.' };

// Newest first. Matches the release notes on GitHub (Halodial/releases).
const RELEASE_LIST: [version: string, date: string, items: string[]][] = [
  ['1.6.1', '10 December 2026', [
    'The control panel tells you when a new version is out: an Update available bar at the top with the version, and an Update button that installs it.',
  ]],
  ['1.6.0', '10 December 2026', [
    'A PDF editor: reorder, turn, duplicate and remove pages, merge PDFs in the order you want, pick a paper size, margins and a background (or none), add page numbers, make the file smaller and set a password. Open it from the dial\'s Make PDF… or Merge…, or from the shelf.',
    'A new video editor: clips on a timeline you can split, trim and reorder, transitions between clips, a music track, plus speed, crop, captions, fades and zoom on clicks. Undo and redo all the way.',
    'Screen recording: stop it from Halodial\'s menu bar icon, show the keys you press, add a camera bubble, and the recording card comes up right away.',
    'Clipboard: history is kept across restarts (a week by default), text in copied pictures is searchable, a paste stack, snippets, and copies from Keychain Access and Passwords are never kept.',
    'Rename many files at once from the dial, folder rules that tidy new files for you, Report a Problem, and export or import your settings.',
    'The control panel\'s Controls tab has screen recording and clipboard controls, and you choose which controls show.',
    'Fixed: the dial\'s sound going quiet after a while, a clipboard paste that needed a second click, and a slow first file dial.',
  ]],
  ['1.5.0', '6 December 2026', [
    'A window switcher on ⌘Tab: every window, not just every app. Pick Stage (one big picture over a strip) or Apps, then windows (app icons with the chosen app\'s windows under them). While ⌘ is held, W closes a window, M minimises it, Q quits its app, F searches by name. The most recent window comes first, minimised ones too, and picking a minimised window brings it back.',
    'Dock previews: rest on a Dock icon to see the app\'s windows, click one, or minimise and close them from there. Click the front app\'s Dock icon to minimise it.',
    'Cut and paste in Finder: ⌘X, then ⌘V in another folder moves the files.',
    'Screen recording: press R on the capture screen, pick an area, a window or the whole screen, with your Mac\'s sound and your microphone. A card to Copy, Save, Edit or Transcribe what was said; a timer, the last area remembered, mouse clicks shown, and a folder of its own.',
    'A video editor: trim or cut out the middle, split into parts, join clips, crop, speed, turn, a title and captions from the speech, saved as MP4, MOV, GIF or WebM under a file size you pick.',
    'Pictures save at a file size you pick too, in the capture editor and the image editor, with how big the file will be.',
    'Scrolling capture: press S on the capture screen and drag over a page or chat; Halodial scrolls it and joins the pictures into one.',
    'Captions from the speech save as an .srt file for YouTube or another editor.',
    'Unlock a password-protected PDF from the dial.',
    'Long names scroll in the switcher and Dock previews instead of being cut. Halodial uses less of your Mac while idle (the click sound and the Dock watch sleep when not needed), and turns window pictures off by itself if macOS\'s window server ever restarts while it runs.',
    'The capture screen: a smooth Screenshot / Record switch, every key listed above the bar, and no more lag while picking an area.',
    'Settings: a Finder-style sidebar, separate Screenshots and Screen Recording pages, a Clipboard page (how much to keep, apps to ignore) and Windows & Dock. The control panel and Clipboard History share Settings\' darker glass.',
  ]],
  ['1.4.1', '5 December 2026', [
    'A new welcome walks you through each permission, one page at a time: what it unlocks, an Allow button, and a tick once it\'s allowed. Skip any you don\'t need.',
    'Hyper key on by default: hold Caps Lock and press D for the dial, V for Clipboard History, S for a new shelf.',
    'Choose which control panel tabs to show, from the panel\'s new ⊞ button or a right click on the tabs.',
    'Settings › Control Panel: the tabs and the one the panel opens on, which switches show or stay pinned, AI alerts and network units.',
    'Fixed: Settings › Keyboard now says which shortcut you really have.',
  ]],
  ['1.4.0', '5 December 2026', [
    'A control panel in the menu bar: click the icon for Modes, one-click switches and live System, Network, Disk and Power numbers. Right-click still opens the menu.',
    'Modes (Recording, Call, Presentation, Deep Work and more) start in calls, Meet in a browser too, while recording, with an app, a display, a Wi-Fi network, at set times or from a shortcut, and put everything back when they end.',
    'Clipboard History: press ✦V (or ⌃⌘V) to search everything you copied, with images and text in full. Pin, paste as plain text; your last five copies are in the dial.',
    'Hyper key: Caps Lock becomes ⌃⌥⇧⌘. ✦D opens the dial, ✦V Clipboard History, ✦S a new shelf. Works alongside Raycast\'s Hyper Key.',
    'Claude and Codex usage: session and week limits, a timer for every Claude Code task, and alerts at 80, 50, 20 and 5% left, at 70 and 90% context, when a task finishes or Claude needs you.',
    'Stay awake with the lid closed, Keep Awake timers, and keep the Mac awake while Claude works.',
    'Controls: quit apps when their last window closes, click the front app\'s Dock icon to hide it, smooth scrolling for mouse wheels.',
    'New Settings: back and forward, a Keyboard page, the real dial and shelf in Appearance, and ⓘ buttons that open the new manual.',
    'Fixed: a screenshot no longer brings Settings forward, the menu bar icon no longer hides behind the notch, and dial labels never break mid-word.',
  ]],
  ['1.3.2', '1 December 2026', [
    'A livelier moving gradient behind your music that costs almost nothing to run. A new song\'s colours spread out from the artwork, and the gradient settles darker when you pause.',
    'Tuck the mini player like a tab: drag it past a side of the screen and it becomes a small arrow at the edge; click it to bring the player back.',
    'Drag the mini player from anywhere on it, including with three-finger drag. Window managers like Rectangle no longer snap it into a tile.',
    'Sharper animated covers on a full-screen Lock Screen, and sharper covers for songs from your own country\'s store.',
    'YouTube and other browser audio now show only in the dial\'s Music ring; the desktop, players and Lock Screen stay with Music and Spotify.',
    'The dial offers JPEG for PNG pictures, and Make PDF makes normal-sized pages with much smaller files.',
    'Capture card: Text closes the card like Copy, and the small round buttons are easier to hit.',
    'No more square shadow edges around the desktop artwork and the widget. Halodial also uses less power when idle.',
  ]],
  ['1.3.1', '30 November 2026', [
    'Animated covers: albums with Apple Music\'s moving artwork now play it on the desktop, Lock Screen, StandBy, widget and full player.',
    'Drag the mini player to a side of the screen to tuck it away. Dragging the player and the widget works again.',
    'Screenshots now include Halodial\'s own windows, like Settings and the players.',
    'No more "Halodial is sharing your screen": listening to the music\'s pace is now off unless you turn it on, and Settings says when macOS will show it.',
    'Settings previews for the desktop, Lock Screen and StandBy fit their boxes.',
  ]],
  ['1.3.0', '30 November 2026', [
    'Music: Halodial follows Spotify, Music and YouTube (or anything playing in a browser). Turn on a mini player, a menu bar player, a desktop widget, or a desktop that becomes the song, its colours flowing behind your icons at the song\'s pace.',
    'The Lock Screen shows the song with a big clock and its controls. StandBy: when the Mac sits idle while music plays, the screen becomes the cover, a clock and the lyrics.',
    'Timed lyrics that light up word by word: in the players, full screen, in the menu bar, on the desktop and the Lock Screen. Lyrics in other languages can show a translation (macOS 15).',
    'In the dial: the launcher\'s Music ring shows the cover in the hub and the song round the rim. Circle Position to seek; Favourite, Lyrics and a Sleep timer are there too.',
    'Sound output with AirPods battery and listening modes, a sleep timer that fades out, music shortcuts, a Now Playing card to share, Last.fm scrobbling and Discord status.',
    'Light on battery: the animation pauses on Low Power Mode and while windows cover the desktop. The desktop, widget and lyrics hide while you share your screen.',
    'Fixed: a capture sometimes needing two clicks, or making two or three cards.',
  ]],
  ['1.2.0', '21 November 2026', [
    'Capture: press ⇧⌘2, then drag an area, click a window or press Space for the whole screen. A magnifier shows the pixels and colour under the pointer; Tab copies the colour.',
    'The capture card: Copy, Save, Edit, Text (reads the words in the capture on your Mac) and Pin (floats it above everything). Drag it into any app.',
    'The editor: arrows, text, a ruler that snaps to edges, boxes, ovals, lines, pen, highlighter, numbered steps, blur, spotlight, a magnifier, and a backdrop with your own picture.',
    'Settings > Capture: save folder, sorting by month or app, PNG or JPEG, what happens after a capture, and the editor\'s first tool and colour.',
    'Capture meets the dial: hold ⌘ on the capture card to convert, compress or share it with the file dial. The launcher\'s Capture ring has Area, Screen, In 3 Seconds, Text Only and Last Capture. Hold ⌥ and tap with three fingers to capture.',
    'If another app already uses a Halodial shortcut, Halodial now says so and offers a free one.',
  ]],
  ['1.1.0', '20 November 2026', [
    'Trackpad edges: hold Control and slide one finger up or down the right edge of the trackpad for volume, the left edge for brightness. The dial opens under your pointer and follows your finger.',
    'Turn it on in Settings > Trackpad edges. Pick another key, or none, and which side is volume.',
  ]],
  ['1.0.3', '20 November 2026', [
    'Fixed: the dial click sound going quiet when you connect earbuds, headphones or AirPlay, or switch the sound output.',
    'New icons across the dial: Mission Control, Desktop, Display Off, Night Shift, keyboard light, Dark Mode, Screenshot, AirDrop, earbuds and more.',
    'Music: Play and Pause are one button that shows what it will do.',
    'Clearer names in the Edit ring: Open editor for images, Open in Preview for PDFs.',
  ]],
  ['1.0.2', '19 November 2026', ['Fixed: the dial click sound stopping after the Mac sleeps or the sound output changes.']],
  ['1.0.1', '19 November 2026', ['Show Halodial in the Dock too, if you like (Settings > General). Clicking the Dock icon opens Settings.']],
  ['1.0.0', '18 November 2026', [
    'File dial: hold ⌘ while dragging to convert, edit, share or file.',
    'Shelf: shake a file while dragging to park it.',
    'Launcher: tap with four fingers for volume, music, display and system controls.',
    'Image editor and video and audio trimmer.',
    'Quality settings per format, Undo on every result, automatic updates.',
  ]],
];

export default function Changelog() {
  return (
    <>
      <PageHead title="What's new." lede={<>Halodial updates itself, so you&apos;re usually on the newest version already. Choose Check for Updates in the menu bar to make sure.</>} />
      <section className="section tight">
        <div className="wrap">
          <ol className="timeline" data-rise>
            {RELEASE_LIST.map(([v, date, items], i) => (
              <li key={v} className={i === 0 ? 'latest' : ''}>
                <div className="tl-meta"><span className="tl-version">{v}</span><time>{date}</time>{i === 0 && <span className="tag">Latest</span>}</div>
                <ul>{items.map(t => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
          <a className="btn ghost" href={RELEASES}>Downloads for every version</a>
        </div>
      </section>
    </>
  );
}
