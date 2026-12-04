import { Fragment } from 'react';
import { GROUPS, MANUAL, type Block, type ManualPage } from '@/lib/manual';

/** {{⌘D}} key caps, **bold** and [label](/path/) links inside manual text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\{\{.+?\}\}|\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('{{')) return <kbd key={i}>{p.slice(2, -2)}</kbd>;
        if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) return <a key={i} href={link[2]}>{link[1]}</a>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

function Figure({ b, eager }: { b: Block; eager?: boolean }) {
  if ('img' in b) {
    return (
      <figure className={`man-shot${b.narrow ? ' narrow' : ''}`}>
        <div className="man-frame">
          <img src={b.img} width={b.w} height={b.h} alt={b.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        </div>
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
  }
  if ('video' in b) {
    return (
      <figure className="man-shot">
        <div className="man-frame video">
          <video src={b.video} poster={b.poster} autoPlay muted loop playsInline preload="metadata" aria-label={b.caption} />
        </div>
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
  }
  return null;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if ('p' in b) return <p key={i}><Inline text={b.p} /></p>;
        if ('tip' in b) return <p key={i} className="man-tip"><Inline text={b.tip} /></p>;
        if ('list' in b) return <ul key={i}>{b.list.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
        if ('keys' in b) {
          return (
            <dl key={i} className="man-keys">
              {b.keys.map(([k, d], j) => <div key={j}><dt><Inline text={k} /></dt><dd><Inline text={d} /></dd></div>)}
            </dl>
          );
        }
        return <Figure key={i} b={b} />;
      })}
    </>
  );
}

/** A manual page: the page list on the left, the page, "On this page" on the right (like Raycast's manual). */
export default function Manual({ page }: { page: ManualPage }) {
  const i = MANUAL.indexOf(page), prev = MANUAL[i - 1], next = MANUAL[i + 1];
  return (
    <div className="manual wrap">
      <nav className="man-side" aria-label="Manual" data-lenis-prevent>
        <a className="man-home" href="/manual/">Manual</a>
        {GROUPS.map((g) => (
          <div key={g} className="man-group">
            <h2>{g}</h2>
            {MANUAL.filter((p) => p.group === g).map((p) => (
              <a key={p.slug} href={`/manual/${p.slug}/`} aria-current={p === page ? 'page' : undefined}>{p.title}</a>
            ))}
          </div>
        ))}
      </nav>
      <article className="man-body">
        <p className="man-crumb">{page.group}</p>
        <h1>{page.title}</h1>
        <p className="man-lede">{page.lede}</p>
        {page.hero && <Figure b={page.hero} eager />}
        {page.sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.title}</h2>
            <Blocks blocks={s.blocks} />
          </section>
        ))}
        <div className="man-pager">
          {prev ? <a href={`/manual/${prev.slug}/`}><span>Previous</span>{prev.title}</a> : <span />}
          {next ? <a className="next" href={`/manual/${next.slug}/`}><span>Next</span>{next.title}</a> : <span />}
        </div>
      </article>
      <aside className="man-toc" aria-label="On this page" data-lenis-prevent>
        <h2>On this page</h2>
        {page.sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
        <a className="man-help" href="/help/">Questions? See Help</a>
      </aside>
    </div>
  );
}
