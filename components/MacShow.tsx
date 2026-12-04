/** Home: the control panel, Clipboard History and the AI tab, as real screenshots with a line each. */
const CARDS: { img: string; w: number; h: number; title: string; text: string; href: string; wide?: boolean }[] = [
  { img: '/manual/clipboard.webp', w: 1028, h: 642, wide: true, title: 'Clipboard History', href: '/manual/clipboard/',
    text: 'Everything you copied, searchable, with pictures and text in full. ✦V, then Return pastes it where you were.' },
  { img: '/manual/panel-switches.webp', w: 631, h: 789, title: 'Modes and switches', href: '/manual/control-panel/',
    text: 'Dark Mode, Do Not Disturb, Keep Awake, awake with the lid closed. Modes that start in a call and put everything back.' },
  { img: '/manual/panel-ai.webp', w: 653, h: 817, title: 'Claude, measured', href: '/manual/ai/',
    text: 'Session and week limits, a timer for every task, alerts before you run out or when Claude needs you.' },
];

export default function MacShow() {
  return (
    <div className="mac-show">
      {CARDS.map((c) => (
        <a key={c.title} className={`mac-card${c.wide ? ' wide' : ''}`} href={c.href} data-rise>
          <span className="mac-shot"><img src={c.img} width={c.w} height={c.h} alt={c.title} loading="lazy" decoding="async" /></span>
          <span className="mac-text"><b>{c.title}</b>{c.text}</span>
        </a>
      ))}
    </div>
  );
}
