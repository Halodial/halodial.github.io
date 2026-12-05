/* The manual (/manual/<slug>/): one entry per page. The app's ⓘ button in Settings opens these slugs, so keep them.
   Text: {{⌘D}} is a key cap, **bold** is bold, [label](/path/) is a link. Pictures are real screenshots of Halodial (public/manual, 2x). */

export type Block =
  | { p: string }
  | { list: string[] }
  | { keys: [keys: string, does: string][] }
  | { img: string; w: number; h: number; alt: string; caption?: string; narrow?: boolean }
  | { video: string; poster: string; caption?: string }
  | { tip: string };

export type Section = { id: string; title: string; blocks: Block[] };
export type ManualPage = { slug: string; group: string; title: string; lede: string; hero?: Block; sections: Section[] };

const shot = (name: string, w: number, h: number, alt: string, caption?: string, narrow?: boolean): Block =>
  ({ img: `/manual/${name}.webp`, w: w / 2, h: h / 2, alt, caption, narrow });

export const MANUAL: ManualPage[] = [
  {
    slug: 'getting-started', group: 'Basics', title: 'Getting started',
    lede: 'Halodial lives in your menu bar. It puts a dial under your pointer for files and apps, and a control panel one click away for your Mac.',
    hero: shot('settings-general', 2578, 1468, 'Halodial Settings, General page: a sidebar of pages and cards of switches'),
    sections: [
      { id: 'install', title: 'Install', blocks: [
        { p: 'Download Halodial, open the disk image and drag Halodial to Applications. Open it from Applications; its icon appears in the menu bar.' },
        { p: 'Halodial isn’t notarized by Apple yet. The first time, macOS says it can’t verify the app: click **Done**, open **System Settings › Privacy & Security**, scroll down and click **Open Anyway**. You only do this once. The one-line install and Homebrew skip this step.' },
        { tip: 'Halodial needs a Mac with Apple silicon and macOS 14 Sonoma or later.' },
      ] },
      { id: 'menu-bar', title: 'The menu bar icon', blocks: [
        { list: [
          '**Click** the icon for the control panel: Modes, switches, live system numbers, AI usage and more.',
          '**Right-click** it for the classic menu: shelves, launcher, capture, music, theme and Settings.',
          '**Drop files** on it to put them on a new shelf.',
          'While Claude Code works, a timer can sit beside the icon (AI tab › Options).',
        ] },
        shot('panel-switches', 1262, 1578, 'The control panel: Modes at the top, then switches grouped by Claude, Screen and more', 'The control panel opens under the menu bar icon.', true),
      ] },
      { id: 'settings', title: 'Settings', blocks: [
        { p: 'Open Settings from the control panel’s gear, the right-click menu, or by opening Halodial again from Applications. Every change saves and applies at once.' },
        { list: [
          '**Search** at the top of the sidebar finds any setting by name.',
          '**‹ ›** go back and forward between pages, like a browser ({{⌘[}} and {{⌘]}}). The first button hides the sidebar.',
          '**ⓘ** opens the page of this manual for whatever you’re looking at.',
          'While Settings is open, Halodial shows its icon in the Dock; minimising sends Settings into it, and clicking the icon brings it back.',
        ] },
        shot('settings-appearance', 2578, 1468, 'Settings, Appearance page: the real dial and shelf in Glass and Solid over the desktop picture', 'Appearance shows the real dial and shelf, in each look, over your own desktop picture.'),
      ] },
      { id: 'permissions', title: 'Permissions', blocks: [
        { p: 'The first time you open Halodial, the welcome walks through each permission on a page of its own: what it unlocks, an **Allow** button that shows macOS’s prompt (or opens the right place in System Settings), and a tick once it’s allowed. Skip any you don’t need; a feature that needs one asks again when you use it. **Settings › About › Show Welcome Again** brings it back.' },
        { keys: [
          ['Accessibility', 'Pasting from Clipboard History, the Hyper key, Dock clicks and smooth scrolling.'],
          ['Screen Recording', 'Capture, and Hide Desktop Icons showing your real wallpaper.'],
          ['Automation', 'Reading Finder’s selection, controlling Music, Spotify and System Events.'],
          ['Notifications', 'Claude alerts: limits, finished tasks, “Claude needs you”.'],
          ['Calendar, Location', 'Optional: starting a mode at a meeting, or on a Wi-Fi network (macOS shows network names only to apps allowed Location).'],
        ] },
      ] },
    ],
  },
  {
    slug: 'keyboard', group: 'Basics', title: 'Keyboard & Hyper key',
    lede: 'One key turns into ⌃⌥⇧⌘ at once, shown as ✦. Halodial’s shortcuts live there, so they never clash with other apps or macOS.',
    hero: shot('settings-keyboard', 2578, 1468, 'Settings, Keyboard page: Hyper Key switch, the key it uses, and the dial, clipboard, capture and shelf shortcuts'),
    sections: [
      { id: 'hyper', title: 'The Hyper key', blocks: [
        { p: 'It’s on from the start, set to Caps Lock (turn it off in **Settings › Keyboard**). Hold the Hyper key and press a letter: Halodial sees ⌃⌥⇧⌘ plus that letter, written ✦ in Halodial. It needs Accessibility; until that’s allowed, the shortcuts without ✦ stay in place.' },
        { list: [
          '**Key**: Caps Lock (⇪), right Command, right Option or right Control.',
          '**Quick press**: what Caps Lock does when you tap it alone: toggle Caps Lock as usual, send Escape, or nothing.',
          'Quitting Halodial gives the key back, so Caps Lock works as normal without it.',
        ] },
      ] },
      { id: 'raycast', title: 'With Raycast', blocks: [
        { p: 'If Raycast’s own Hyper Key already uses Caps Lock, Halodial shares it instead of taking the key: Raycast keeps Caps Lock, and Halodial’s ✦ shortcuts still work. Keep ✦D, ✦V and ✦S free in Raycast.' },
      ] },
      { id: 'shortcuts', title: 'Shortcuts', blocks: [
        { keys: [
          ['{{✦D}}', 'Open the launcher dial.'],
          ['{{✦V}}', 'Open Clipboard History.'],
          ['{{✦S}}', 'Open a new, empty shelf.'],
          ['{{⇧⌘2}}', 'Capture part of the screen.'],
          ['{{⌥⌘C}}', 'Open the file dial for the files selected in Finder.'],
          ['Hold {{⌘}} while dragging', 'Open the file dial under the pointer.'],
        ] },
        { p: 'Without the Hyper key the dial is {{⌃⌥Space}}, Clipboard History {{⌃⌘V}} and a new shelf {{⌥⌘S}}. Click any shortcut in Settings and press new keys to change it; ↺ brings the default back. Each shortcut’s line in Settings says which one you have, and how to get the ✦ one. A mode can have a shortcut of its own, and so can muting the microphone.' },
      ] },
    ],
  },
  {
    slug: 'file-dial', group: 'Core features', title: 'File dial',
    lede: 'Drag a file, hold ⌘, and a dial opens under your pointer: convert, edit, share or file it without opening another app.',
    hero: shot('filedial', 1728, 1080, 'The file dial for a photo: File, Convert, Edit and Share around a hub naming the file', 'The file dial for a photo. Each slot opens a ring of its own.'),
    sections: [
      { id: 'open', title: 'Opening it', blocks: [
        { list: [
          'Start dragging one or more files and hold {{⌘}} (before or after the drag starts). Change the key in Settings › File wheel.',
          'Or select files in Finder and press {{⌥⌘C}}.',
        ] },
      ] },
      { id: 'use', title: 'Picking an option', blocks: [
        { list: [
          '**File**: copy, move, AirDrop, copy the path, open in Terminal or in another app.',
          '**Convert**: every format the files can become, for example JPG, PNG, HEIC, WebP, AVIF or PDF for images. See [all formats](/formats/).',
          '**Edit**: compress, crop, resize, rotate, remove metadata, make a PDF, edit video, trim audio, and **Unlock** a password-protected PDF (it asks for the password and saves a copy without it).',
          '**Share**: the Mac’s share options and your recipes.',
        ] },
        { p: 'Move toward a slot and drop the file there, or rest on a slot with › for a moment and its options fill the ring. The hub goes back a level. With the keyboard: arrows move, {{↑}} opens, {{↩}} runs, {{Esc}} closes.' },
        { p: 'While a conversion runs, the rim fills as files finish and the hub shows ✓ when it’s done. Recipes chain steps, such as resize then WebP; build them in Settings › Recipes, or start from [the recipe ideas](/recipes/).' },
      ] },
    ],
  },
  {
    slug: 'launcher', group: 'Core features', title: 'Launcher dial',
    lede: 'The same dial without a file: volume, music, display, your switches, clipboard and apps, a flick away.',
    hero: shot('dial', 1728, 1080, 'The launcher dial: Volume, Music, System, Display, Safari and Clipboard around the hub', 'The launcher. Slots with › open a ring of their own.'),
    sections: [
      { id: 'open', title: 'Opening it', blocks: [
        { list: [
          'Press {{✦D}} (or {{⌃⌥Space}} without the Hyper key).',
          'Tap the trackpad with four fingers (or three, in Settings › Launcher).',
          'Slide one finger up or down the very edge of the trackpad with {{⌃}} held: the dial opens on Volume or Brightness and follows your finger (Settings › Trackpad edges).',
        ] },
      ] },
      { id: 'slots', title: 'What it holds', blocks: [
        { list: [
          '**Volume** and **Brightness** turn the rim into a slider: circle the pointer to change the level.',
          '**Music**: the song in the hub, previous, play/pause, next, position and favourite.',
          '**System**: Mission Control, desktop, screenshot, display off, lock, Spotlight and sound output.',
          '**Display**: brightness, Night Shift, keyboard light, Dark Mode.',
          '**Switches**: your Modes and every switch from the control panel.',
          '**Clipboard**: the last five things you copied, with pictures for images.',
          'Any app, folder or link you add.',
        ] },
        shot('settings-launcher', 2578, 1468, 'Settings, Launcher page: the dial preview and the list of slots', 'Settings › Launcher: click a slot to change it, drag to reorder.'),
      ] },
    ],
  },
  {
    slug: 'shelf', group: 'Core features', title: 'Shelf',
    lede: 'A small card that holds files while you get to where they’re going.',
    hero: shot('shelf', 884, 1104, 'A shelf holding three files: a photo, an icon and a PDF', 'A shelf with three files.', true),
    sections: [
      { id: 'open', title: 'Opening a shelf', blocks: [
        { list: [
          'Shake a file while you drag it: a shelf opens beside it.',
          'Press {{✦S}} for an empty one.',
          'Drop files on the menu bar icon.',
          'Watch a folder (Settings › Shelf) and new files there appear on a shelf.',
        ] },
      ] },
      { id: 'use', title: 'Using it', blocks: [
        { list: [
          'Drag the stack out to drop every file, or open the list to drag one.',
          'The ••• menu: AirDrop, share, copy, copy paths, reveal, move, ZIP, paste, clear, rename, colour and pin to a screen edge.',
          'Closed shelves are kept under Recent Shelves in the menu and the control panel’s Halodial tab.',
        ] },
      ] },
    ],
  },
  {
    slug: 'capture', group: 'Core features', title: 'Screenshots',
    lede: 'Screenshots with a card that stays out of your way: copy, save, mark up, read the text or pin it on screen.',
    hero: shot('card', 1000, 1250, 'The capture card after a screenshot: the picture, its size and app, and Copy, Save, Edit, Text and Pin', 'The card after a capture.', true),
    sections: [
      { id: 'take', title: 'Taking one', blocks: [
        { list: [
          'Press {{⇧⌘2}}, then drag over an area, click a window, or press {{Space}} for the whole screen. A magnifier beside the pointer shows the pixels and their colour.',
          'Or hold {{⌥}} and tap the trackpad with three fingers: the whole screen under the pointer, at once.',
          'The bar at the bottom switches between **Screenshot** and **Record** (or press {{R}}); the row above it lists every key.',
        ] },
        { keys: [
          ['{{Tab}}', 'Copy the colour under the pointer as a hex code.'],
          ['{{←}} {{→}} {{↑}} {{↓}}', 'Nudge the pointer one point; with {{⇧}}, ten.'],
          ['{{Space}}', 'The whole screen.'],
          ['{{R}}', 'Switch to recording. See [Screen recording](/manual/recording/).'],
          ['{{S}}', 'Scrolling capture: drag over a page, chat or list and Halodial scrolls it for you, joining the pictures into one tall one. It stops at the end, or press {{Esc}}. Needs Accessibility.'],
          ['{{Esc}}', 'Cancel.'],
        ] },
        { tip: 'Capture needs Screen Recording: System Settings › Privacy & Security › Screen Recording, turn on Halodial, then reopen it.' },
      ] },
      { id: 'card', title: 'The card', blocks: [
        { list: [
          '**Copy** and **Save** (to the folder in Settings › Screenshots, sorted by app or date if you like).',
          '**Edit** opens the markup editor: arrows, boxes, pen, text, numbered callouts, crop and a backdrop. The menu beside its Save picks the format (PNG, JPEG, HEIC, TIFF) and a file size (full quality, or under 2 MB, 1 MB, 500 KB or 200 KB), and shows how big the file will be.',
          '**Text** copies the words in the picture.',
          '**Pin** keeps it floating on screen.',
          'Hold {{⌘}} on the card for the file dial: convert or share the capture straight away.',
        ] },
        shot('settings-capture', 1800, 1332, 'Settings, Screenshots page: the shortcut, the three-finger tap, and what happens after a capture'),
      ] },
    ],
  },
  {
    slug: 'recording', group: 'Core features', title: 'Screen recording',
    lede: 'Record an area, a window or the whole screen, with your voice, then trim, crop, caption and send it.',
    hero: shot('recording-card', 720, 696, 'The recording card: the video playing, its length, and Copy, Save, Edit and Transcribe', 'The card after a recording.', true),
    sections: [
      { id: 'record', title: 'Recording', blocks: [
        { list: [
          'Press {{⇧⌘2}}, then {{R}} (or click **Record** in the bar). Drag an area, click a window, or press {{Space}} for the whole screen.',
          'Or choose **Record Screen…** in the menu, the launcher’s Capture ring or the control panel’s Halodial tab.',
          'A small pill counts the time. Click **Stop**, or press {{⇧⌘2}} again. The pill never shows in the video.',
          'With **Remember the last area** on, last time’s area is waiting: press {{↩}} or click inside it to record it again.',
        ] },
      ] },
      { id: 'card', title: 'The card', blocks: [
        { p: 'When you stop, the recording plays on a card, silently and on a loop. It isn’t saved until you press **Save**; close the card without saving and an Undo still saves it.' },
        { list: [
          '**Copy** puts the video file on the clipboard, ready to paste into Messages, Mail or a chat.',
          '**Save** moves it to your recordings folder (the Desktop at first).',
          '**Edit** saves it and opens the video editor.',
          '**Transcribe** copies what was said as text, worked out on your Mac when macOS has the language.',
        ] },
      ] },
      { id: 'editor', title: 'The video editor', blocks: [
        { p: 'Drag the two handles on the strip of frames to choose the part you want; press {{Space}} to play it. Then use the tabs:' },
        { list: [
          '**Basics**: **Keep** the selection, or **Cut out** to remove it and join what’s either side. Speed from 0.5× to 2×, turn left or right, sound on or off.',
          '**Crop**: drag the frame or its corners, or pick 16:9, 9:16, 1:1 or 4:5.',
          '**Text**: a title at the top, middle or bottom, for the whole video or the first 3 seconds, and **captions from the speech** (**Save .srt** keeps them as a subtitle file).',
          '**Split & Join**: **Split at playhead** as many times as you like to save one file per part, or add other clips before or after this one to save them as one video.',
        ] },
        shot('video-editor', 1680, 1344, 'The video editor: the video with a title, a strip of frames with two handles, the Text tab, and Save as MP4 at full quality', 'The Text tab: a title at the bottom of the picture.'),
        { p: '**Save as** MP4, MOV, GIF or WebM, at full quality or under a file size you pick (50, 25, 10, 8 or 5 MB). The editor shows the file’s size now and about what it will save. New files go next to the original, which isn’t changed.' },
      ] },
      { id: 'settings', title: 'Settings › Screen Recording', blocks: [
        { list: [
          '**Save to**: Desktop, Documents, Movies or any folder. **Then open in** QuickTime Player or Mail.',
          '**Timer**: count down 5 or 10 seconds after you pick, before recording starts.',
          '**The Mac’s sound** and **Microphone** (your Mac’s default microphone at first, or pick one). macOS asks for the microphone once.',
          '**Show the pointer**, **Show mouse clicks**, and **30 or 60 fps**.',
        ] },
        shot('settings-recording', 1800, 1332, 'Settings, Screen Recording page: save to, then open in, timer, remember the last area, sound, microphone, pointer, clicks and frame rate'),
        { tip: 'Recordings need macOS 15 or later.' },
      ] },
    ],
  },
  {
    slug: 'clipboard', group: 'Core features', title: 'Clipboard History',
    lede: 'Everything you copy, searchable, with images and text shown in full.',
    hero: shot('clipboard', 2056, 1284, 'Clipboard History: a search field, a list of copied items with their apps, and a preview with details', 'Clipboard History, opened with ✦V.'),
    sections: [
      { id: 'open', title: 'Opening it', blocks: [
        { p: 'Press {{✦V}} (or {{⌃⌘V}} without the Hyper key), or choose Clipboard History in the control panel’s Halodial tab. The launcher’s Clipboard slot holds the last five.' },
      ] },
      { id: 'use', title: 'Finding and pasting', blocks: [
        { list: [
          'Type to search; pick All Types, Text, Images, Links or Files.',
          'The preview shows the whole text or picture, the app it came from, characters and words, how many times you copied it and when.',
          'Copying the same thing again moves it to the top instead of adding it twice.',
        ] },
        { keys: [
          ['{{↑}} {{↓}}', 'Move through the list.'],
          ['{{↩}}', 'Paste into the app you were in.'],
          ['{{⇧↩}}', 'Paste as plain text.'],
          ['{{⌘1}} … {{⌘9}}', 'Paste one of the first nine.'],
          ['{{⌘P}}', 'Pin or unpin: pinned items stay at the top.'],
          ['{{⌘⌫}}', 'Delete the item.'],
          ['{{Esc}}', 'Close and go back to your app.'],
        ] },
      ] },
      { id: 'privacy', title: 'Privacy', blocks: [
        { list: [
          'History is kept in memory only and is gone when Halodial quits. Pinned items are saved on your Mac.',
          'Anything a password manager marks as concealed or temporary is never kept.',
          'Clear All in the window removes everything except pins.',
        ] },
      ] },
      { id: 'settings', title: 'Settings › Clipboard', blocks: [
        { list: [
          'The shortcut, and how many items to keep: 50, 150 (at first) or 500.',
          '**Never keep copies from**: add apps whose copies Halodial should ignore, such as a banking app.',
          '**Clear history**: everything except pins.',
        ] },
        shot('settings-clipboard', 1800, 1332, 'Settings, Clipboard page: shortcut, how many items to keep, clear history, and apps whose copies are never kept'),
      ] },
    ],
  },
  {
    slug: 'control-panel', group: 'Your Mac', title: 'Control panel',
    lede: 'Modes and one-click switches for your Mac, plus live numbers for the system, network, disk and battery.',
    hero: shot('panel-switches', 1262, 1578, 'The Switches tab: four Modes, then Claude and Screen switches', 'Switches: Modes on top, then every switch by group.', true),
    sections: [
      { id: 'switches', title: 'Switches', blocks: [
        { p: 'Each switch flips one Mac setting: Dark Mode, Night Shift, True Tone, hide the Dock or menu bar, hide desktop icons (a still of your wallpaper covers them, nothing restarts), Do Not Disturb, mute sound or microphone, Wi-Fi, Bluetooth and more. Actions like Empty Trash, Lock Screen or Hide All Apps run once; Hide All Apps shows an Undo.' },
        { list: [
          '**Edit** pins switches to the top or hides the ones you don’t use. Search still finds hidden ones.',
          '**Keep Awake** has a timer: 30 minutes to 8 hours, or until downloads finish.',
          '**Awake with Lid Closed** keeps the Mac running with the lid shut. The first time, macOS asks for your password once; it turns itself off below 15% battery.',
          '**Do Not Disturb**: Set Up… makes two shortcuts for you; click Add Shortcut in each.',
        ] },
      ] },
      { id: 'customise', title: 'Make it yours', blocks: [
        { p: 'Keep only the tabs you use: click **⊞** at the bottom of the panel, or right-click the tabs, and untick the rest. Everything shows until you change it, and one tab always stays.' },
        { p: '**Settings › Control Panel** has it all in one place:' },
        { list: [
          '**Tabs**: show or hide each one, and pick the tab the panel **opens on** (or the last one used).',
          '**Switches**: the eye shows or hides a switch in the panel, the pin keeps it at the top. Modes can still use hidden switches.',
          '**AI Usage**: the menu bar timer and session %, alerts, and keeping the Mac awake while Claude works.',
          '**Network**: speeds in bits per second, like a speed test.',
          '**Reset Control Panel** shows everything again.',
        ] },
      ] },
      { id: 'modes', title: 'Modes', blocks: [
        { p: 'A mode turns several switches on together and puts each one back when it ends, even after a restart. Built in: Recording, Call, Presentation and Deep Work; + adds ready-made ones such as Night, Movie, Gaming, Reading and Quiet, or your own.' },
        { p: 'A mode can start by itself:' },
        { list: [
          'during calls and meetings: when any app uses the microphone (Meet in a browser too), or when a Calendar meeting with a Meet, Zoom or Teams link starts;',
          'while the screen is recorded or shared;',
          'while an app is open, a display is connected or you’re on a Wi-Fi network;',
          'at set times, or from a shortcut of its own.',
        ] },
        { tip: 'A mode that starts by itself never moves the Dock or menu bar, and no mode restarts Finder or the Dock, so a call is never disturbed and minimised windows stay put.' },
      ] },
      { id: 'tabs', title: 'The other tabs', blocks: [
        shot('panel-system', 1282, 1604, 'The System tab: temperatures, CPU and GPU use, memory pressure', 'System: temperatures, CPU, GPU and memory, sampled only while you look.', true),
        { list: [
          '**AI**: Claude and Codex usage. See [AI usage & Claude](/manual/ai/).',
          '**Controls**: the window switcher, Dock previews and clicks, Finder cut and paste, quit on close, smooth scrolling. See [Windows & Dock](/manual/controls/).',
          '**Network**, **Disk** and **Power**: speeds and apps using the network, disk space, health and live activity, battery and what uses energy.',
          '**Halodial**: the right-click menu as cards.',
        ] },
        shot('panel-halodial', 1306, 1634, 'The Halodial tab: new shelf, recent shelves, launcher, capture, clipboard, music switches', undefined, true),
      ] },
    ],
  },
  {
    slug: 'ai', group: 'Your Mac', title: 'AI usage & Claude',
    lede: 'Your Claude plan’s limits, a timer for every Claude Code task, and alerts before you run out.',
    hero: shot('panel-ai', 1306, 1634, 'The AI tab: Claude session and week limits, running tasks, Codex limits, spending and a trend', 'The AI tab.', true),
    sections: [
      { id: 'connect', title: 'Connecting Claude Code', blocks: [
        { p: 'Click **Connect Claude Code** in the AI tab. Halodial adds a status line and a few hooks to Claude Code’s settings (a copy of the old file is kept). Claude Code then tells Halodial its limits and when each task starts and stops. Halodial never reads your sign-in, and nothing leaves your Mac. Disconnect removes only Halodial’s parts.' },
      ] },
      { id: 'see', title: 'What you see', blocks: [
        { list: [
          '**Session** and **Week**: how much of your plan is left and when it resets.',
          '**Tasks**: each prompt starts a timer that stops when Claude finishes (or you press Esc). Optional: the timer beside the menu bar icon.',
          '**Spending**: what your Claude Code use would cost at API prices, with today against a usual day. Then a trend, models, projects and a 13-week activity grid.',
          '**Codex**: its plan limits, read from Codex’s own logs.',
        ] },
      ] },
      { id: 'alerts', title: 'Alerts', blocks: [
        { list: [
          'Session and week at 80%, 50%, 20% and 5% left, and when a limit resets.',
          'A session’s context at 70% and 90% full.',
          '“Claude needs you” when Claude Code stops to ask for permission or waits for you.',
          'When a task finishes.',
        ] },
        { p: '**Keep the Mac awake while Claude works** turns Awake with Lid Closed on while a task runs and off when the last one ends, so closing the lid doesn’t stop Claude. These are also switches at the top of the control panel.' },
      ] },
    ],
  },
  {
    slug: 'controls', group: 'Your Mac', title: 'Windows & Dock',
    lede: 'Every window on ⌘Tab, previews on the Dock, Finder cut and paste, and small fixes for apps and the mouse.',
    hero: shot('settings-windows', 1800, 1332, 'Settings, Windows & Dock page: window switcher and its style, Dock preview, quit on close with the apps that stay open', 'Settings › Windows & Dock. The same switches are in the control panel’s Controls tab.'),
    sections: [
      { id: 'switcher', title: 'Window switcher on ⌘Tab', blocks: [
        { p: 'Every window, not just every app. Hold {{⌘}} and press {{Tab}}; let go of {{⌘}} to switch. Two looks, in Settings › Windows & Dock › Style:' },
        shot('switcher', 1980, 950, 'The window switcher in the Apps style: app icons in a glass bar with window counts, TextEdit chosen, its three windows as pictures below, and a row of key hints', 'Apps, then windows: ⌘Tab picks the app, ⌘` or the arrows pick its window. The key hints sit under the pictures.'),
        { list: [
          '**Stage**: a big picture of the window you’re on, every window in a strip below.',
          '**Apps, then windows**: app icons like macOS’s own ⌘Tab; under them, the chosen app’s windows as pictures.',
        ] },
        { keys: [
          ['{{Tab}} {{←}} {{→}}', 'Next or previous app (Stage: window).'],
          ['{{`}} {{↑}} {{↓}}', 'The app’s other windows.'],
          ['{{W}}', 'Close the highlighted window. The switcher stays open on the rest.'],
          ['{{M}}', 'Minimise it.'],
          ['{{F}}', 'Search: type part of an app or window name; you can let go of {{⌘}}. Return switches, Esc cancels.'],
          ['{{Q}}', 'Quit its app.'],
          ['{{Esc}}', 'Cancel.'],
        ] },
        { p: 'Keep {{⌘}} held for all of these; the pointer picks a window too. Windows on another Space or minimised show the last picture Halodial saw of them, marked as such. Let go on a minimised window and it comes back and takes you there; one on another Space takes you to that Space. macOS’s own ⌘Tab comes back when the switcher is off or Halodial quits.' },
      ] },
      { id: 'dock', title: 'The Dock', blocks: [
        { list: [
          '**Dock previews**: rest the pointer on a running app’s Dock icon to see its windows. Click one to bring it forward; hover it to minimise or close.',
          '**Click the Dock icon to minimise**: click the front app’s icon and its windows minimise; click again to bring one back. Or **hide** the app instead, like {{⌘H}}.',
        ] },
        shot('dock-preview', 1346, 603, 'A Dock preview: resting the pointer on TextEdit in the Dock shows a glass card with its three windows as pictures and their names', 'Rest the pointer on a Dock icon: its windows, live. Click one to bring it forward.', true),
      ] },
      { id: 'quit', title: 'Quit apps when their last window closes', blocks: [
        { p: 'Close an app’s last window and Halodial quits it a few seconds later (it can still ask to save). Apps that run fine without windows, such as Finder, Music, Spotify, Mail and Messages, are on a list that never quits; add your own.' },
      ] },
      { id: 'files', title: 'Cut and paste in Finder', blocks: [
        { p: 'Select files and press {{⌘X}}: a card shows what’s being moved. Press {{⌘V}} in another folder and they move there, with Finder’s own undo. Renaming and search keep normal cut and paste.' },
      ] },
      { id: 'scroll', title: 'Smooth scrolling for mouse wheels', blocks: [
        { p: 'Each wheel notch becomes a short glide instead of a jump; set the distance with the slider. Trackpads and the Magic Mouse are already smooth and aren’t changed.' },
        { tip: 'Everything on this page needs Accessibility; window pictures also need Screen Recording. Turn each one on in Settings › Windows & Dock or the control panel’s Controls tab. If you use another app for the same thing (Dock previews, cut and paste), turn one of them off.' },
      ] },
    ],
  },
  {
    slug: 'music', group: 'Music', title: 'Music',
    lede: 'Whatever plays in Music, Spotify or a browser, on your desktop, menu bar, Lock Screen and in the dial.',
    hero: { video: '/music/players-v3.mp4', poster: '/music/players-v3.webp', caption: 'The mini player and the desktop card.' },
    sections: [
      { id: 'places', title: 'Where it shows', blocks: [
        { list: [
          '**Mini Player**: a small card that floats on top. Drag a side edge to tuck it away; swipe sideways for next and previous.',
          '**Desktop** and **Widget**: the artwork on your desktop, under your windows.',
          '**Menu Bar**: the song beside the icon, with controls one click away.',
          '**Lock Screen** and **StandBy**: the song while the Mac is locked or idle.',
          '**Lyrics Full Screen**: synced lyrics that fill the screen.',
        ] },
        { video: '/music/lyrics-v3.mp4', poster: '/music/lyrics-v3.webp', caption: 'Lyrics, full screen.' },
        shot('settings-music', 2578, 1468, 'Settings, Music page: backdrop style and options for how the music player reacts', 'Turn each place on in Settings › Music, or from the right-click menu.'),
      ] },
    ],
  },
];

export const GROUPS = [...new Set(MANUAL.map((p) => p.group))];
export const manualPage = (slug: string) => MANUAL.find((p) => p.slug === slug);
