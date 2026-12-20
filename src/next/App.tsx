import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { asset, LIVE_EMBED, LIVE_URL, nextMatch, ourGoals, record, results, SPONSOR, squad, stories, theirGoals } from './data';

const ease = [0.22, 1, 0.36, 1] as const;
const CREST = asset('bez_red_cut.png');
const CLASSIC = '../';
type Squad = (typeof squad)[number];
type Story = (typeof stories)[number];

/* ---------------- matchday clock ---------------- */
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return now;
}

function Digit({ value }: { value: string }) {
  return (
    <span className="num" aria-hidden>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={value} style={{ display: 'inline-block' }}
          initial={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease }}>
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Clock({ kickoff }: { kickoff: number }) {
  const now = useNow();
  const diff = kickoff - now;
  if (diff <= 0 && diff > -2 * 3600e3) return <div className="clock"><span className="state">Live now</span></div>;
  if (diff <= -2 * 3600e3) return <div className="clock"><span className="state">Full time</span></div>;
  const s = Math.floor(diff / 1000);
  const parts: [number, string][] = [[Math.floor(s / 86400), 'days'], [Math.floor((s % 86400) / 3600), 'hours'], [Math.floor((s % 3600) / 60), 'minutes'], [s % 60, 'seconds']];
  const shown = parts[0][0] === 0 ? parts.slice(1) : parts;
  return (
    <div className="clock" role="timer" aria-label={`Kick-off in ${shown.map(([v, l]) => `${v} ${l}`).join(', ')}`}>
      {shown.map(([v, l]) => (
        <div className="unit" key={l}>
          <Digit value={String(v).padStart(2, '0')} />
          <span className="lab">{l}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- small interactions ---------------- */
function Magnetic({ children, className, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 18 }), y = useSpring(0, { stiffness: 220, damping: 18 });
  const reduce = useReducedMotion();
  return (
    <motion.a ref={ref} className={className} style={{ x, y }} {...(rest as object)}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.22); y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.a>
  );
}

function Rise({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="mask">
      <motion.span style={{ display: 'inherit' }} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

/* ---------------- sections ---------------- */
function Nav({ onTop }: { onTop: boolean }) {
  return (
    <nav className={`nav ${onTop ? '' : 'solid'}`} aria-label="Main">
      <a href="#top" aria-label="Bezbets FC home"><img className="crest" src={CREST} alt="" /></a>
      <div className="links">
        <a href="#form">Results</a>
        <a href="#squad">Squad</a>
        <a href="#stories">Stories</a>
        <a href="#kit">Home kit</a>
      </div>
      <a className="live" href="#watch"><span className="dot" />Watch live</a>
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const lineY = useTransform(scrollY, [0, 900], [0, 160]);
  const lineScale = useTransform(scrollY, [0, 900], [1, 1.08]);
  const textY = useTransform(scrollY, [0, 900], [0, -120]);
  const fade = useTransform(scrollY, [0, 600], [1, 0]);
  const m = nextMatch;
  const date = m ? new Date(m.timestamp) : null;
  const day = date?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const time = date?.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Harare' });
  return (
    <header className="hero" id="top">
      <div className="glow" />
      <motion.img className="squadline" src={asset('squad-line.webp')} alt="Bezbets FC players in the red home kit"
        style={{ y: lineY, scale: lineScale, transformOrigin: 'bottom center' }}
        initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, ease, delay: 0.2 }} />
      <motion.div className="when" style={{ opacity: fade }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }}>
        {m ? (<><strong>{day}, {time}</strong>{m.stadiumName}, Bulawayo. Free entry.</>) : <strong>Season 2026</strong>}
      </motion.div>
      <motion.h1 style={{ y: textY }}>
        <span className="home"><Rise>Bezbets</Rise></span>
        {m && (
          <span className="away">
            <Rise delay={0.12}><span className="v">v</span></Rise>
            <Rise delay={0.18}>{m.opponent.replace(/ FC$/, '')}</Rise>
          </span>
        )}
      </motion.h1>
      <motion.div className="foot" style={{ opacity: fade }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1, ease }}>
        {m ? <Clock kickoff={m.timestamp} /> : <span />}
        <div className="actions">
          <Magnetic className="btn primary" href="#watch"><span className="dot" style={{ background: '#fff' }} />Watch the stream</Magnetic>
          <Magnetic className="btn ghost" href="#form">See results</Magnetic>
        </div>
      </motion.div>
    </header>
  );
}

function Stream() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const width = useTransform(scrollYProgress, [0.15, 0.62], ['58vw', '100vw']);
  const radius = useTransform(scrollYProgress, [0.15, 0.62], [28, 0]);
  const capOpacity = useTransform(scrollYProgress, [0.12, 0.3, 0.5], [0, 1, 0]);
  return (
    <section className="stream" id="watch" ref={ref} aria-label="Live stream">
      <div className="stick">
        <motion.div className="cap" style={{ opacity: capOpacity }}>
          <h2>Can't make it to Raylton? Watch from anywhere.</h2>
          <p>The match streams here from kick-off. If the player won't start, <a href={LIVE_URL} target="_blank" rel="noopener noreferrer">open it on YouTube</a>.</p>
        </motion.div>
        <motion.div className="frame" style={{ width, borderRadius: radius }}>
          <iframe src={LIVE_EMBED} title={`Bezbets FC v ${nextMatch?.opponent ?? ''} live stream`} loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
        </motion.div>
      </div>
    </section>
  );
}

function Form() {
  const shown = results.slice(0, 6);
  const words = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  const w = (n: number) => words[n] ?? String(n);
  return (
    <section className="paper section" id="form">
      <p className="kicker">Results so far</p>
      <h2 className="headline">{w(record.played)} played. {w(record.won)} won.</h2>
      <div className="form-row">
        {shown.map((m, i) => {
          const us = ourGoals(m), them = theirGoals(m), won = us > them;
          return (
            <motion.article key={m.id} className={`result ${won ? 'won' : us === them ? 'drawn' : 'lost'}`}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease, delay: i * 0.07 }}>
              {won && <span className="won-mark" aria-hidden />}
              <div className="date">{new Date(m.timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</div>
              <div className="score" aria-label={`Bezbets ${us}, ${m.opponent} ${them}`}>{us}<span className="sep">–</span>{them}</div>
              <div className="opp">{m.opponent}</div>
              <div className="meta">{won ? 'Won' : us === them ? 'Drew' : 'Lost'}, {m.isHome ? 'home' : 'away'}</div>
            </motion.article>
          );
        })}
      </div>
      <div className="tally">
        <div><b>{record.scored}</b>goals scored</div>
        <div><b>{record.conceded}</b>goals conceded</div>
        <div><b>{record.lost}</b>{record.lost === 1 ? 'defeat' : 'defeats'}</div>
      </div>
    </section>
  );
}

const ROLES = ['All', 'Goalkeeper', 'Defender', 'Midfielder', 'Forward'] as const;
const roleLabel: Record<string, string> = { All: 'Everyone', Goalkeeper: 'Keepers', Defender: 'Defenders', Midfielder: 'Midfield', Forward: 'Forwards' };

function SquadRail({ onOpen }: { onOpen: (p: Squad) => void }) {
  const [role, setRole] = useState<(typeof ROLES)[number]>('All');
  const list = useMemo(() => {
    const l = role === 'All' ? squad : squad.filter((p) => p.roleGroup === role);
    return [...l].sort((a, b) => Number(!!b.cutout) - Number(!!a.cutout) || a.number - b.number);
  }, [role]);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  return (
    <section className="squad" id="squad">
      <div className="head">
        <div>
          <p className="kicker">The squad</p>
          <h2 className="headline">The faces behind the red shirt.</h2>
        </div>
        <div className="filters" role="group" aria-label="Filter by position">
          {ROLES.map((r) => (
            <button key={r} aria-pressed={role === r} onClick={() => { setRole(r); rail.current?.scrollTo({ left: 0, behavior: 'smooth' }); }}>
              {role === r && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{roleLabel[r]}</span>
            </button>
          ))}
        </div>
      </div>
      <div ref={rail} className={`rail ${dragging ? 'dragging' : ''}`}
        onPointerDown={(e) => { if (e.pointerType !== 'mouse' || !rail.current) return; drag.current = { down: true, x: e.clientX, left: rail.current.scrollLeft, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current; if (!d.down || !rail.current) return;
          const dx = e.clientX - d.x; if (Math.abs(dx) > 5) { d.moved = true; setDragging(true); }
          rail.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => { drag.current.down = false; setDragging(false); }}
        onPointerLeave={() => { drag.current.down = false; setDragging(false); }}
        onKeyDown={(e) => {
          if (!rail.current) return;
          if (e.key === 'ArrowRight') rail.current.scrollBy({ left: 340, behavior: 'smooth' });
          if (e.key === 'ArrowLeft') rail.current.scrollBy({ left: -340, behavior: 'smooth' });
        }}>
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.button layout key={p.id} className="card"
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease }}
              onClick={(e) => { if (drag.current.moved) { e.preventDefault(); drag.current.moved = false; return; } onOpen(p); }}
              aria-label={`${p.name}, number ${p.number}, ${p.position}. Open profile`}>
              <div className="stage">
                <span className="big" aria-hidden>{p.number}</span>
                {p.cutout ? <img src={p.cutout} alt="" draggable={false} loading="lazy" />
                  : p.photo ? <img className="photo" src={p.photo} alt="" draggable={false} loading="lazy" />
                  : <span className="mono" aria-hidden>{p.name.split(' ').map((s) => s[0]).join('').slice(0, 2)}</span>}
              </div>
              <div className="name">{p.name}</div>
              <div className="pos"><b>{p.number}</b>{p.position}</div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <p className="rail-hint">Drag, scroll sideways or use the arrow keys. Choose a player to see their profile.</p>
    </section>
  );
}

function Stories({ onOpen }: { onOpen: (s: Story) => void }) {
  const [active, setActive] = useState(0);
  const list = stories.slice(0, 5);
  return (
    <section className="paper section" id="stories">
      <p className="kicker">From the club</p>
      <h2 className="headline">Every matchday, told properly.</h2>
      <div className="stories-grid">
        <div className="visual">
          <AnimatePresence initial={false}>
            <motion.img key={list[active].id} src={list[active].image} alt=""
              initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease }} />
          </AnimatePresence>
        </div>
        <div>
          {list.map((s, i) => (
            <button key={s.id} className="story" data-active={i === active}
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => onOpen(s)}>
              <div className="d">{s.date}</div>
              <h3>{s.title}</h3>
              <AnimatePresence initial={false}>
                {i === active && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }}>
                    {s.summary}
                  </motion.p>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Kit() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [120, -60]);
  const ring = useTransform(scrollYProgress, [0, 1], [0.7, 1.25]);
  return (
    <section className="kit" id="kit" ref={ref}>
      <div className="copy">
        <h2>Red at home.</h2>
        <p>The 2026 home shirt, worn at Raylton. Red body, white trim and the crest over the heart.</p>
        <div className="actions">
          <Magnetic className="btn dark" href={`${CLASSIC}#shop`}>Shop the home kit</Magnetic>
        </div>
      </div>
      <div className="figure">
        <motion.div className="ring" style={{ scale: ring }} />
        <motion.img src={asset('home-kit.webp')} alt="Bezbets FC player in the red home kit" style={{ y }} loading="lazy" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="top">
        <div className="brand">
          <img src={CREST} alt="Bezbets FC crest" />
          <p>Bulawayo Bezbets FC. A social football club from Bulawayo, founded 2026.</p>
        </div>
        <div><h4>Club</h4><ul><li><a href="#form">Results</a></li><li><a href="#squad">Squad</a></li><li><a href="#stories">Stories</a></li></ul></div>
        <div><h4>Matchday</h4><ul><li><a href="#watch">Live stream</a></li><li><a href={LIVE_URL} target="_blank" rel="noopener noreferrer">YouTube</a></li><li><a href={`${CLASSIC}#fixtures`}>Fixtures</a></li></ul></div>
        <div><h4>More</h4><ul><li><a href={`${CLASSIC}#shop`}>Shop</a></li><li><a href={CLASSIC}>Classic site</a></li></ul></div>
      </div>
      <div className="bottom">
        <span>© 2026 Bulawayo Bezbets FC</span>
        <span className="sponsor">Sponsored by <img src={SPONSOR} alt="Bezbets" /></span>
      </div>
      <div className="wordmark" aria-hidden>BEZBETS</div>
    </footer>
  );
}

/* ---------------- overlays ---------------- */
function Sheet({ open, onClose, light, label, children }: { open: boolean; onClose: () => void; light?: boolean; label: string; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div className={`sheet ${light ? 'light' : ''}`} role="dialog" aria-modal="true" aria-label={label}
            initial={{ y: '100%', x: '-50%' }} animate={{ y: 0, x: '-50%' }} exit={{ y: '100%', x: '-50%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}>
            <button className="close" onClick={onClose} aria-label="Close" autoFocus>×</button>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [player, setPlayer] = useState<Squad | null>(null);
  const [story, setStory] = useState<Story | null>(null);
  const [onTop, setOnTop] = useState(true);
  useEffect(() => { const f = () => setOnTop(window.scrollY < 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const progress = useMotionValue(0);
  const { scrollYProgress } = useScroll();
  useEffect(() => scrollYProgress.on('change', (v) => progress.set(v)), [scrollYProgress, progress]);

  return (
    <>
      <motion.div aria-hidden style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: 'var(--gold)', transformOrigin: '0 50%', scaleX: progress, zIndex: 60 }} />
      <Nav onTop={onTop} />
      <main>
        <Hero />
        <Stream />
        <Form />
        <SquadRail onOpen={setPlayer} />
        <Stories onOpen={setStory} />
        <Kit />
      </main>
      <Footer />

      <Sheet open={!!player} onClose={() => setPlayer(null)} label={player ? `${player.name} profile` : 'Player'}>
        {player && (
          <div className="player-sheet">
            <div className="pic">
              <span className="n" aria-hidden>{player.number}</span>
              {player.cutout ? <img src={player.cutout} alt={player.name} /> : player.photo ? <img className="photo" src={player.photo} alt={player.name} /> : null}
            </div>
            <div className="info">
              <h3>{player.name}</h3>
              <div className="role">Number {player.number}, {player.position}</div>
              <p className="bio">{player.bio}</p>
              <div className="stats">
                <div><b>{player.appearances}</b><span>Appearances</span></div>
                {player.roleGroup === 'Goalkeeper'
                  ? <div><b>{player.cleanSheets ?? 0}</b><span>Clean sheets</span></div>
                  : <div><b>{player.goals}</b><span>Goals</span></div>}
                <div><b>{player.assists}</b><span>Assists</span></div>
              </div>
            </div>
          </div>
        )}
      </Sheet>

      <Sheet open={!!story} onClose={() => setStory(null)} light label={story?.title ?? 'Story'}>
        {story && (
          <article className="reader">
            <p className="kicker">{story.date}</p>
            <h3>{story.title}</h3>
            <img src={story.image} alt="" />
            {story.content.map((c, i) => <p key={i}>{c}</p>)}
          </article>
        )}
      </Sheet>
    </>
  );
}
