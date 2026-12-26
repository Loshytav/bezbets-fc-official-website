import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, CalendarDays, Camera, Clock, MapPin, ShieldCheck, Target, Trophy, Tv, Users, X } from 'lucide-react';
import { asset, asset2, BASE, LIVE_EMBED, LIVE_URL, nextMatch, ourGoals, record, results, squad, stories, STREAMS_URL, theirGoals } from './data';

const ease = [0.22, 1, 0.36, 1] as const;
const CREST = asset('bez_red_cut.png');
const CLASSIC = `${BASE}classic/`;
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Raylton+Sports+Club+Bulawayo';
/** The embedded YouTube video is the replay of this match. */
const REPLAY_MATCH = 'm-eastern-dec20';
/** Upcoming matches that will be streamed on the BezBets TV channel. */
const LIVE_MATCHES = ['m-africabet-dec27'];
const streaming = !!nextMatch && LIVE_MATCHES.includes(nextMatch.id);
const streamOpp = (streaming ? nextMatch : results.find((r) => r.id === REPLAY_MATCH))?.opponent.replace(/ FC$/, '') ?? '';
const NEXT_MAPS = !nextMatch ? MAPS : nextMatch.stadiumName.startsWith('Raylton') ? MAPS : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nextMatch.stadiumName} Bulawayo`)}`;
const CRESTS: Record<string, string> = { africabet: 'africabet-crest.png', eastern: 'eastern-crest.jpg', dental: 'dental-crest.jpg', 'fc amastreetkidz': 'amastreetkidz-crest.png' };
const crestFor = (name: string) => { const k = Object.keys(CRESTS).find((x) => name.toLowerCase().startsWith(x)); return k ? asset2(CRESTS[k]) : ''; };
const YT_THUMB = `https://i.ytimg.com/vi/${LIVE_EMBED.split('/embed/')[1]?.split('?')[0]}/hqdefault.jpg`;
type Player = (typeof squad)[number];
type Story = (typeof stories)[number];

/* ---------- helpers ---------- */
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return now;
}
function splitName(n: string) {
  const parts = n.trim().split(/\s+/);
  if (parts.length === 1) return { first: '', last: parts[0] };
  return { first: parts.slice(0, -1).join(' '), last: parts[parts.length - 1] };
}
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [v, setV] = useState(0);
  useEffect(() => { if (!inView) return; const c = animate(0, to, { duration: 1.4, ease, onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop(); }, [inView, to]);
  return <b ref={ref}>{v}</b>;
}
function Countdown({ at }: { at: number }) {
  const now = useNow();
  const d = at - now;
  if (d <= 0 && d > -2 * 3600e3) return <div className="count is-live"><div><b>LIVE</b><span>now</span></div></div>;
  if (d <= -2 * 3600e3) return <div className="count"><div><b>FT</b><span>full time</span></div></div>;
  const s = Math.floor(d / 1000);
  const p: [number, string][] = [[Math.floor(s / 86400), 'days'], [Math.floor((s % 86400) / 3600), 'hrs'], [Math.floor((s % 3600) / 60), 'min'], [s % 60, 'sec']];
  return (
    <div className="count" role="timer" aria-label="Time to kick-off">
      {(p[0][0] ? p : p.slice(1)).map(([v, l]) => <div key={l}><b>{String(v).padStart(2, '0')}</b><span>{l}</span></div>)}
    </div>
  );
}
const Arrow = () => <span className="ar"><ArrowRight size={16} /></span>;

/* ---------- top bar ---------- */
function Top({ solid }: { solid: boolean }) {
  return (
    <header className={`top ${solid ? 'solid' : ''}`}>
      <a className="brand" href="#top" aria-label="Bezbets FC home">
        <img src={CREST} alt="" />
        <span><b>BEZBETS</b><span>FC</span></span>
      </a>
      <nav className="tabs" aria-label="Main">
        <a href="#news">Latest news</a>
        <a href="#matches">Matches</a>
        <a href="#squad">Squad</a>
        <a href="#live">BEZ TV</a>
        <a href="#gallery">Gallery</a>
      </nav>
      <a className="livepill" href="#live"><span className="dot" /><span className="lp-w">Watch </span>{streaming ? 'live' : 'replay'}</a>
    </header>
  );
}

/* ---------- hero slider ---------- */
type Slide = { key: string; label: string; lines: [string, 'gold' | 'white'][]; text: string; cut: string; word: string; cta: [string, string]; cta2: [string, string] };
function buildSlides(): Slide[] {
  const last = results[0];
  const s: Slide[] = [];
  if (nextMatch) {
    const t = new Date(nextMatch.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Harare' });
    s.push({
      key: 'next', label: nextMatch.neutral ? `Last match of the year · ${nextMatch.opponent}` : `${nextMatch.isHome ? 'Home day' : 'Away day'} · ${nextMatch.opponent}`,
      lines: nextMatch.neutral ? [['FINAL', 'gold'], ['SHOWDOWN.', 'white']] : nextMatch.isHome ? [['RAYLTON', 'gold'], ['GOES RED', 'gold'], ['THIS SUNDAY.', 'white']] : [['ON THE', 'gold'], ['ROAD', 'gold'], ['AGAIN.', 'white']],
      text: nextMatch.neutral
        ? `Bezbets FC v ${nextMatch.opponent}, ${new Date(nextMatch.timestamp).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Harare' })}, kick-off ${t} at ${nextMatch.stadiumName}. Free entry${streaming ? ', or watch live on YouTube' : ''}.`
        : nextMatch.isHome
        ? `Bezbets FC v ${nextMatch.opponent}, kick-off ${t} at ${nextMatch.stadiumName}. Free entry${streaming ? ', or watch every minute live on YouTube' : ''}.`
        : `${nextMatch.opponent} v Bezbets FC, ${new Date(nextMatch.timestamp).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, kick-off ${t} at ${nextMatch.stadiumName}. Come out and back the boys.`,
      cut: nextMatch.neutral ? 'cut/p-tanaka.webp' : 'cut/hero-mavado.webp', word: nextMatch.neutral ? 'FINALE' : nextMatch.isHome ? 'MATCHDAY' : 'AWAY DAY',
      cta: streaming ? ['Watch live', '#live'] : ['Match centre', '#matches'], cta2: streaming ? ['Match centre', '#matches'] : ['Get directions', NEXT_MAPS],
    });
  }
  if (last) {
    const us = ourGoals(last), them = theirGoals(last), won = us > them;
    const score = last.isHome ? `${last.homeScore}–${last.awayScore}` : `${last.homeScore}–${last.awayScore}`;
    s.push({
      key: 'last', label: `Full time · ${last.isHome ? `Bezbets ${score} ${last.opponent}` : `${last.opponent} ${score} Bezbets`}`,
      lines: won ? [['ANOTHER', 'white'], ['WIN FOR', 'gold'], ['THE RED.', 'white']] : [['WE REGROUP.', 'white'], ['WE RISE.', 'gold'], ['WE GO AGAIN.', 'white']],
      text: last.scorers?.length ? `Bezbets goals: ${last.scorers.filter((g) => g.team === 'bezbets').map((g) => `${g.player}${g.minute ? ` ${g.minute}'` : ''}`).join(', ')}.` : `${us > them ? 'Three points for the red.' : us === them ? 'A point on the board.' : 'Not our day.'} Thank you to every supporter who came out${last.id === REPLAY_MATCH ? ' and everyone who watched the stream' : ''}.`,
      cut: 'cut/hero-kingdom.webp', word: score, cta: ['Match report', '#news'], cta2: ['All results', '#matches'],
    });
  }
  s.push({
    key: 'squad', label: 'Squad 2026', lines: [['THE BOYS', 'gold'], ['IN RED.', 'white']],
    text: 'Bulawayo Bezbets FC is a social football club from Bulawayo, founded in 2026. Meet the players behind the shirt.',
    cut: 'cut/hero-mandla.webp', word: 'BEZBETS', cta: ['Meet the squad', '#squad'], cta2: ['Gallery', '#gallery'],
  });
  return s;
}
const SLIDE_MS = 8000;

function Hero({ onStory }: { onStory: (s: Story) => void }) {
  const slides = useMemo(buildSlides, []);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const t = setTimeout(() => setI((v) => (v + 1) % slides.length), SLIDE_MS); return () => clearTimeout(t); }, [i, paused, slides.length]);
  useEffect(() => { const f = () => setPaused(document.hidden); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const pX = useTransform(sx, (v) => v * -26), wX = useTransform(sx, (v) => v * 40), fX = useTransform(sx, (v) => v * 14), fY = useTransform(sy, (v) => v * 10);
  const sl = slides[i];
  return (
    <section className="hero" id="top" aria-roledescription="carousel"
      onPointerMove={(e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}>
      <AnimatePresence mode="sync">
        <motion.div key={sl.key} className="slide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          <motion.div className="bgword" style={{ x: wX }} initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease }}>{sl.word}</motion.div>
          <div className="rim" />
          <motion.div style={{ x: pX, position: 'absolute', inset: 0 }}>
            <motion.img className="player" src={asset2(sl.cut)} alt=""
              initial={{ x: '-20%', opacity: 0, scale: 1.06, filter: 'blur(10px)' }} animate={{ x: '-50%', opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ x: '-80%', opacity: 0, filter: 'blur(8px)' }} transition={{ duration: 1.2, ease }} />
          </motion.div>
          <div className="shade" />
          <div className="copy">
            <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }}>{sl.label}</motion.div>
            <h1 className="display">
              {sl.lines.map(([t, c], k) => (
                <span className="ln" key={t}>
                  <motion.span className={c === 'gold' ? 'gold' : ''} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.35 + k * 0.1, duration: 1, ease }}>{t}</motion.span>
                </span>
              ))}
            </h1>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8, ease }}>{sl.text}</motion.p>
            <motion.div className="ctas" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease }}>
              <a className="btn red" href={sl.cta[1]}>{sl.cta[0]}<Arrow /></a>
              <a className="btn line plain" href={sl.cta2[1]} {...(sl.cta2[1].startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{sl.cta2[0]}</a>
              {sl.key === 'next' && nextMatch && <Countdown at={nextMatch.timestamp} />}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>


      <motion.div className="frames" style={{ x: fX, y: fY }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1.1, ease }}>
        <svg className="lines" viewBox="0 0 520 480" aria-hidden>
          {['M30 150 H-40', 'M282 200 H330 V232', 'M156 96 V40 H320', 'M36 336 V250', 'M476 410 V460 H260'].map((d, k) => (
            <motion.path key={d} d={d} fill="none" stroke="#d9b25f" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1 + k * 0.12, duration: 1, ease }} />
          ))}
        </svg>
        <a className="f-tile" href="#matches">
          <div className="label">Season 2026</div>
          <b>{record.won}</b>
          <span>Wins from {record.played} games</span>
        </a>
        <button className="f-box" onClick={() => onStory(stories[0])}>
          <h3>{stories[0].title}</h3>
          <p>{stories[0].summary}</p>
          <span className="more">Full story</span>
        </button>
        <a className="f-card" href="#live">
          <div className="img"><img src={streaming ? asset2('live-showdown.jpg') : YT_THUMB} alt="" onError={(e) => { (e.target as HTMLImageElement).src = asset2('team-field.jpg'); }} /><span className="play" /></div>
          <div className="t"><h4>{streaming ? `Watch: Bezbets v ${streamOpp}` : `Replay: Bezbets v ${streamOpp}`}</h4><span className="more">{streaming ? 'Live on BEZ TV' : 'Watch on BEZ TV'}</span></div>
        </a>
        <a className="f-sq" href="#gallery"><Camera size={18} /><span>Team<br />archive</span></a>
      </motion.div>

      <div className="dashes" role="tablist" aria-label="Slides">
        {slides.map((s, k) => (
          <button key={s.key} role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}: ${s.label}`} onClick={() => setI(k)}>
            <i>{k < i ? <b /> : k === i ? <motion.b key={`${i}-${paused}`} initial={{ scaleX: 0 }} animate={{ scaleX: paused ? 0.15 : 1 }} transition={{ duration: paused ? 0.3 : SLIDE_MS / 1000, ease: 'linear' }} /> : null}</i>
          </button>
        ))}
        <span className="n"><b>{String(i + 1).padStart(2, '0')}</b> / {String(slides.length).padStart(2, '0')}</span>
      </div>
    </section>
  );
}

/* ---------- feature strip ---------- */
function Features() {
  const items = [
    { ic: <Tv size={24} />, h: 'Live on YouTube', p: 'Every home game streamed on BEZ TV, so nobody misses a minute.', href: '#live' },
    { ic: <MapPin size={24} />, h: 'Free entry at Raylton', p: 'Raylton Recreation Club, Bulawayo. Bring your voice and your red.', href: MAPS },
    { ic: <Users size={24} />, h: 'A club for Bulawayo', p: 'A social side built on friendship, discipline and Sunday football.', href: '#squad' },
  ];
  return (
    <div className="features">
      {items.map((f, k) => (
        <motion.a key={f.h} className="feature" href={f.href} target={f.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.1, duration: 0.8, ease }}>
          <span className="ic">{f.ic}</span>
          <span><h3>{f.h}</h3><p>{f.p}</p><span className="bar" style={{ display: 'block' }} /></span>
        </motion.a>
      ))}
    </div>
  );
}

/* ---------- squad carousel ---------- */
const ROLES = ['All', 'Goalkeeper', 'Defender', 'Midfielder', 'Forward'] as const;
const RLABEL: Record<string, string> = { All: 'All players', Goalkeeper: 'Goalkeepers', Defender: 'Defenders', Midfielder: 'Midfielders', Forward: 'Forwards' };

function useWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => { const f = () => setW(window.innerWidth); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  return w;
}

function Squad({ onOpen }: { onOpen: (list: Player[], i: number) => void }) {
  const [role, setRole] = useState<(typeof ROLES)[number]>('All');
  const list = useMemo(() => {
    const l = role === 'All' ? squad : squad.filter((p) => p.roleGroup === role);
    return [...l].sort((a, b) => Number(!!b.cutout) - Number(!!a.cutout) || a.number - b.number);
  }, [role]);
  const withCut = list.filter((p) => p.cutout).length;
  const start = Math.min(3, Math.max(0, Math.floor(withCut / 2)));
  const [active, setActive] = useState(start);
  useEffect(() => setActive(start), [role, start]);
  const n = list.length;
  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);
  const w = useWidth();
  const reach = w > 1200 ? 3 : w > 760 ? 2 : 1;
  const down = useRef<number | null>(null);
  return (
    <section className="sec" id="squad">
      <div className="sec-head">
        <div><span className="label">First team</span><h2 className="display">The squad<span className="gold">.</span></h2></div>
        <div className="arrows">
          <button className="arrow" onClick={() => go(-1)} aria-label="Previous player"><ArrowLeft size={20} /></button>
          <span className="counter"><b>{String(active + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span>
          <button className="arrow" onClick={() => go(1)} aria-label="Next player"><ArrowRight size={20} /></button>
        </div>
      </div>
      <div className="squad-ctrl">
        <div className="chips" role="group" aria-label="Filter by position">
          {ROLES.map((r) => <button key={r} className="chip" aria-pressed={role === r} onClick={() => setRole(r)}>{RLABEL[r]}</button>)}
        </div>
      </div>
      <div className="squad" tabIndex={0} aria-label="Player carousel. Use the arrow keys to move."
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'Enter') onOpen(list, active); }}
        onPointerDown={(e) => { down.current = e.clientX; }}
        onPointerUp={(e) => { if (down.current === null) return; const dx = e.clientX - down.current; down.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
        <div className="floor" />
        {list.map((p, k) => {
          let o = k - active; if (o > n / 2) o -= n; if (o < -n / 2) o += n;
          if (Math.abs(o) > reach) return null;
          const center = o === 0;
          const cw = w > 760 ? 350 : 260;
          const x = center ? -cw / 2 : o * (w > 760 ? 236 : 190) + Math.sign(o) * (w > 760 ? 70 : 20) - 115;
          const nm = splitName(p.name);
          return (
            <motion.div key={p.id} className={`panel ${center ? 'center' : ''}`} style={{ zIndex: 10 - Math.abs(o) }}
              initial={false} animate={{ x, opacity: center ? 1 : 1 - Math.abs(o) * 0.22, filter: center ? 'brightness(1)' : `brightness(${1 - Math.abs(o) * 0.16})` }}
              transition={{ type: 'spring', stiffness: 170, damping: 24 }}
              onClick={() => (center ? onOpen(list, k) : setActive(k))}
              role="button" aria-label={center ? `Open ${p.name} profile` : `Show ${p.name}`}>
              <div className="skew">
                {p.cutout ? <img className="cut" src={p.cutout} alt="" draggable={false} loading="lazy" />
                  : p.photo ? <img className="cut" src={p.photo} alt="" draggable={false} style={{ height: '100%', width: '140%', objectFit: 'cover' }} />
                  : <span className="mono"><img src={CREST} alt="" /><b>{p.number}</b></span>}
                <div className="shadow" />
              </div>
              {center ? (
                <motion.div className="cap" key={p.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease }}>
                  <div className="bigname">
                    <span className="first">{nm.first || nm.last}<span className="sup">{p.number}</span></span>
                    {nm.first && <span className="last">{nm.last}</span>}
                  </div>
                  <div className="pos">{p.position}</div>
                </motion.div>
              ) : (
                <div className="cap"><div className="num">{p.number}</div><div className="nm">{p.name}</div></div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- player profile ---------- */
function Profile({ list, index, onClose, onMove }: { list: Player[]; index: number; onClose: () => void; onMove: (i: number) => void }) {
  const p = list[index];
  const nm = splitName(p.name);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onMove((index + 1) % list.length); if (e.key === 'ArrowLeft') onMove((index - 1 + list.length) % list.length); };
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [index, list.length, onClose, onMove]);
  const keeper = p.roleGroup === 'Goalkeeper';
  return (
    <>
      <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div className="profile" role="dialog" aria-modal="true" aria-label={`${p.name} profile`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <button className="x" onClick={onClose} aria-label="Close profile" autoFocus><X size={22} /></button>
        <div className="inner">
          <div className="sub"><span>Profile</span><span>{p.roleGroup}</span><span>Number {p.number}</span><span>{p.nationality}</span></div>
          <AnimatePresence mode="wait">
            <motion.div key={p.id} className="stage" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.6, ease }}>
              <motion.div className="frame" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.15, duration: 0.9, ease }} style={{ transformOrigin: 'left' }} />
              <div className="glow" />
              <svg className="streak" viewBox="0 0 600 700" preserveAspectRatio="none" aria-hidden>
                {['M80 520 L190 470 L170 500 L320 420', 'M560 180 L470 260 L500 255 L400 360', 'M120 300 L260 330 L235 345 L380 360'].map((d, k) => (
                  <motion.path key={d} d={d} fill="none" stroke={k === 1 ? '#d9b25f' : '#ff4b57'} strokeWidth="2" strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 1, 0.5] }} transition={{ delay: 0.4 + k * 0.15, duration: 0.9, ease }} />
                ))}
              </svg>
              {p.cutout ? <img src={p.cutout} alt={p.name} /> : p.photo ? <img src={p.photo} alt={p.name} style={{ height: '80%', bottom: '6%' }} /> : null}
              <div className="bigname">
                {nm.first && <span className="first"><span className="sup">{p.number}</span>{nm.first}</span>}
                <span className="last">{!nm.first && <span className="sup">{p.number}</span>}{nm.last}</span>
              </div>
            </motion.div>
          </AnimatePresence>
          <motion.div className="side-cards" key={`c-${p.id}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease }}>
            <div className="ptile">
              <div><b>{p.appearances}</b><span>Apps</span></div>
              <div><b>{keeper ? p.cleanSheets ?? 0 : p.goals}</b><span>{keeper ? 'Clean sheets' : 'Goals'}</span></div>
              <div><b>{p.assists}</b><span>Assists</span></div>
            </div>
            <div className="pcard"><h4>{p.position}</h4><p>{p.bio}</p></div>
            <div className="pbox">
              <div><span>Shirt</span><b>{p.number}</b></div>
              <div><span>Position</span><b>{p.roleGroup}</b></div>
              {p.bestFoot && <div><span>Best foot</span><b>{p.bestFoot}</b></div>}
              <div><span>Nationality</span><b>{p.nationality}</b></div>
            </div>
            <div className="pnav">
              <button className="arrow" onClick={() => onMove((index - 1 + list.length) % list.length)} aria-label="Previous player"><ArrowLeft size={20} /></button>
              <button className="arrow" onClick={() => onMove((index + 1) % list.length)} aria-label="Next player"><ArrowRight size={20} /></button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}

/* ---------- match centre ---------- */
function Matches() {
  const m = nextMatch;
  const date = m ? new Date(m.timestamp) : null;
  return (
    <section className="sec" id="matches">
      <div className="sec-head">
        <div><span className="label">Match centre</span><h2 className="display">Next up<span className="gold">.</span></h2></div>
        <a className="link-all" href={`${CLASSIC}#fixtures`}>All fixtures <ArrowRight size={16} /></a>
      </div>
      <div className="mc">
        {m && date ? (
          <motion.div className="next" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}>
            <div className="bg"><img src={asset2('team-field.jpg')} alt="" /></div>
            <div className="label gold">{m.competition}</div>
            <div className="vs" style={m.isHome ? undefined : { flexDirection: 'row-reverse' }}>
              <div className="club"><img src={CREST} alt="Bezbets FC crest" /><b>Bezbets FC</b></div>
              <div className="vsmark">VS</div>
              <div className="club away">{crestFor(m.opponent) ? <img src={crestFor(m.opponent)} alt={`${m.opponent} crest`} style={crestFor(m.opponent).endsWith('.png') ? { background: 'none', padding: 0 } : undefined} /> : <span style={{ display: 'grid', placeItems: 'center', width: 124, height: 124, margin: '0 auto', border: '2px solid rgba(217,178,95,.5)', borderRadius: '50%', fontSize: 40, fontWeight: 900, color: 'var(--gold)' }}>{m.opponentShort}</span>}<b>{m.opponent}</b></div>
            </div>
            <div>
              <div className="meta">
                <span><CalendarDays size={16} />{date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                <span><Clock size={16} />{date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Harare' })}</span>
                <span><MapPin size={16} />{m.stadiumName}</span>
              </div>
              <div className="row">
                <Countdown at={m.timestamp} />
                {streaming ? <a className="btn gold" href="#live">Watch live<Arrow /></a> : <a className="btn gold" href={NEXT_MAPS} target="_blank" rel="noopener noreferrer">Get directions<Arrow /></a>}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div className="next" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}>
            <div className="bg"><img src={asset2('team-field.jpg')} alt="" /></div>
            <div className="label gold">Next fixture</div>
            <div className="vs">
              <div className="club"><img src={CREST} alt="Bezbets FC crest" /><b>Bezbets FC</b></div>
              <div className="vsmark">VS</div>
              <div className="club"><span style={{ display: 'grid', placeItems: 'center', width: 124, height: 124, margin: '0 auto', border: '2px dashed rgba(217,178,95,.5)', borderRadius: '50%', fontSize: 44, fontWeight: 900, color: 'var(--gold)' }}>?</span><b>To be confirmed</b></div>
            </div>
            <div className="row"><p style={{ color: 'rgba(255,255,255,.8)', maxWidth: '40ch' }}>The next opponent, date and venue will be announced here. Follow the club on social media for the latest.</p>
              <a className="btn gold" href="#news">Latest news<Arrow /></a></div>
          </motion.div>
        )}
        <div className="results">
          {results.slice(0, 6).map((r, k) => {
            const us = ourGoals(r), them = theirGoals(r);
            const res = us > them ? 'W' : us === them ? 'D' : 'L';
            return (
              <motion.div key={r.id} className={`res ${res}`} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.06, duration: 0.7, ease }}>
                <span className="k" />
                <div>
                  <div className="o">{r.opponent}</div>
                  <div className="w">{new Date(r.timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}, {r.neutral ? r.stadiumName : r.isHome ? 'home' : 'away'}</div>
                </div>
                <div className="s"><b aria-label={`Bezbets ${us}, ${r.opponent} ${them}`}>{us}–{them}</b><span className="tag">{res}</span></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- live stream ---------- */
function Live() {
  return (
    <section className="sec" id="live">
      <div className="live">
        <div>
          <span className="badge-live"><span className="dot" />{streaming ? 'BEZ TV live' : 'BEZ TV replay'}</span>
          {streaming && nextMatch ? (
            <>
              <h2 className="display">Can't make it?<br /><span className="gold">Watch it here.</span></h2>
              <p>Bezbets FC v {nextMatch.opponent} streams live on the BezBets TV channel from kick-off, {new Date(nextMatch.timestamp).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'Africa/Harare' })} at {new Date(nextMatch.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Harare' })}.</p>
            </>
          ) : (
            <>
              <h2 className="display">Missed it?<br /><span className="gold">Watch it back.</span></h2>
              <p>The full stream of Bezbets FC v {streamOpp} FC is here to watch again.</p>
            </>
          )}
          <div className="ctas">
            <a className="btn red" href={streaming ? STREAMS_URL : LIVE_URL} target="_blank" rel="noopener noreferrer">Open on YouTube<Arrow /></a>
          </div>
        </div>
        <motion.div className="tv" initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }}>
          <div className="frame">
            {streaming ? (
              <a className="tv-link" href={STREAMS_URL} target="_blank" rel="noopener noreferrer" aria-label={`Watch Bezbets FC v ${nextMatch!.opponent} on the BezBets TV YouTube channel`}>
                <img src={asset2('live-showdown.jpg')} alt="" />
                <span className="play" />
              </a>
            ) : <iframe src={LIVE_EMBED} title="Bezbets FC live stream" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- stats band ---------- */
function Band() {
  return (
    <section className="sec">
      <motion.div className="band" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}>
        <div><h3 className="display">Season 2026<br /><span className="gold">in numbers</span></h3><p>Every game since the club's first friendly, counted from our match records.</p></div>
        <div className="stat"><ShieldCheck size={28} /><CountUp to={record.played} /><span>Played</span></div>
        <div className="stat"><Trophy size={28} /><CountUp to={record.won} /><span>Won</span></div>
        <div className="stat"><Target size={28} /><CountUp to={record.scored} /><span>Goals scored</span></div>
        <div className="stat"><CalendarDays size={28} /><CountUp to={record.lost} /><span>Lost</span></div>
      </motion.div>
    </section>
  );
}

/* ---------- news ---------- */
function News({ onOpen }: { onOpen: (s: Story) => void }) {
  return (
    <section className="sec" id="news">
      <div className="sec-head">
        <div><span className="label">Latest news</span><h2 className="display">From the club<span className="gold">.</span></h2></div>
        <a className="link-all" href={`${CLASSIC}#news`}>All news <ArrowRight size={16} /></a>
      </div>
      <div className="cards">
        {stories.slice(0, 4).map((s, k) => (
          <motion.button key={s.id} className="ncard" onClick={() => onOpen(s)} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.08, duration: 0.8, ease }}>
            <img src={s.image} alt="" loading="lazy" />
            <div className="t"><div className="label">{s.category} · {s.date}</div><h3>{s.title}</h3><p>{s.summary}</p></div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

/* ---------- gallery ---------- */
type Photo = { src: string; alt: string };
const ARCHIVE: Photo[] = [
  ['first-xi.jpg', 'Bezbets FC first eleven before the Savemore Bullets game'],
  ['scene-1.jpg', 'Match action on a Sunday afternoon'],
  ['team-meeting.jpg', 'Team talk before kick-off'],
  ['scene-savemore.jpg', 'Bezbets v Savemore Bullets'],
  ['team-field.jpg', 'The team on the pitch'],
  ['scene-2.jpg', 'Bezbets pressing high'],
].map(([f, alt]) => ({ src: asset2(f), alt }));
const EASTERN_ALBUM: Photo[] = [
  'Assistant coach Sigauke enjoying the afternoon at Raylton',
  'Assistant coach Sigauke at Raylton',
  'All smiles from assistant coach Sigauke',
  'Thumbs up from forward Blessed Ndlovu',
  'Blessed Ndlovu all smiles at Raylton',
  'Thumbs up before kick-off',
  'Keeper Sibanda Dion gloving up in the orange kit',
  'Sibanda Dion getting ready for Eastern FC',
  'Gloves on: keeper Sibanda Dion',
  'Stewart Mhaka in the black and gold',
  'Thumbs up from Stewart Mhaka',
  'Right back Tanaka, arms folded and ready',
  'Tanaka in the black and gold',
  'Centre back Prince Mhike, all smiles',
  'Prince Mhike in the black and gold',
  'Prince Mhike, big smile, big personality',
].map((alt, k) => ({ src: asset2(`album-eastern/${String(k + 1).padStart(2, '0')}.jpg`), alt }));
const ALBUMS = [
  { key: 'eastern', label: 'Bezbets v Eastern FC', sub: 'Raylton, 20 Dec', photos: EASTERN_ALBUM, portrait: true },
  { key: 'archive', label: 'Team archive', sub: 'Season 2026', photos: ARCHIVE, portrait: false },
];
function Gallery({ onOpen }: { onOpen: (list: Photo[], i: number) => void }) {
  const [tab, setTab] = useState(ALBUMS[0].key);
  const album = ALBUMS.find((a) => a.key === tab)!;
  return (
    <section className="sec" id="gallery">
      <div className="sec-head">
        <div><span className="label">Matchday photos</span><h2 className="display">Gallery<span className="gold">.</span></h2></div>
        <div className="chips" role="tablist" aria-label="Albums">
          {ALBUMS.map((a) => (
            <button key={a.key} role="tab" className="chip" aria-selected={tab === a.key} aria-pressed={tab === a.key} onClick={() => setTab(a.key)}>{a.label}</button>
          ))}
        </div>
      </div>
      <p className="album-sub">{album.sub} · {album.photos.length} photos</p>
      <AnimatePresence mode="wait">
        <motion.div key={album.key} className={`gallery ${album.portrait ? 'portrait' : ''}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }}>
          {album.photos.map((p, k) => (
            <motion.button key={p.src} onClick={() => onOpen(album.photos, k)} aria-label={`Open photo: ${p.alt}`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: k * 0.05, duration: 0.6, ease }}>
              <img src={p.src} alt={p.alt} loading="lazy" />
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* ---------- call to action + footer ---------- */
function Cta() {
  return (
    <motion.section className="cta" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}>
      <div className="bg"><img src={asset2('first-xi.jpg')} alt="" /></div>
      <div><h2 className="display">Ready for <span className="gold">{nextMatch ? new Date(nextMatch.timestamp).toLocaleDateString('en-GB', { weekday: 'long' }) : 'Sunday'}?</span></h2><p>{nextMatch?.neutral ? `Bezbets FC v ${nextMatch.opponent} at ${nextMatch.stadiumName}. The last match of the year. Entry is free, so come out and back the boys.` : nextMatch && !nextMatch.isHome ? `${nextMatch.opponent} v Bezbets FC at ${nextMatch.stadiumName}. Come out and back the boys.` : 'Free entry at Raylton Recreation Club. Come early, wear red and back the boys.'}</p></div>
      <div className="ctas">
        <a className="btn gold" href={NEXT_MAPS} target="_blank" rel="noopener noreferrer">Get directions<Arrow /></a>
        <a className="btn line plain" href={streaming ? '#live' : '#matches'}>{streaming ? 'Watch live' : 'Match centre'}</a>
      </div>
    </motion.section>
  );
}
function Footer() {
  return (
    <footer className="foot">
      <div className="grid">
        <div><img className="c" src={CREST} alt="Bezbets FC crest" /><p>Bulawayo Bezbets FC. A social football club from Bulawayo, founded 2026.</p></div>
        <div><h4>Club</h4><ul><li><a href="#news">News</a></li><li><a href="#squad">Squad</a></li><li><a href="#gallery">Gallery</a></li></ul></div>
        <div><h4>Matchday</h4><ul><li><a href="#matches">Match centre</a></li><li><a href="#live">BEZ TV live</a></li><li><a href={NEXT_MAPS} target="_blank" rel="noopener noreferrer">Directions to {nextMatch?.stadiumName ?? 'Raylton'}</a></li></ul></div>
        <div><h4>More</h4><ul><li><a href={`${CLASSIC}#shop`}>Shop</a></li><li><a href={LIVE_URL} target="_blank" rel="noopener noreferrer">YouTube</a></li><li><a href={CLASSIC}>Classic site</a></li></ul></div>
      </div>
      <div className="base"><span>© 2026 Bulawayo Bezbets FC</span><span className="spons">Sponsored by <img src={asset2('sponsor.png')} alt="Bezbets" /></span></div>
    </footer>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 60); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const [prof, setProf] = useState<{ list: Player[]; i: number } | null>(null);
  const [story, setStory] = useState<Story | null>(null);
  const [view, setView] = useState<{ list: Photo[]; i: number } | null>(null);
  const photo = view ? view.list[view.i] : null;
  const setPhoto = (_: null) => setView(null);
  const step = (d: number) => setView((v) => (v ? { ...v, i: (v.i + d + v.list.length) % v.list.length } : v));
  useEffect(() => {
    if (!story && !photo) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setStory(null); setPhoto(null); } if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [story, photo]);

  return (
    <>
      <div className="stadium" aria-hidden><div className="lamp l" /><div className="lamp r" /><div className="beam l" /><div className="beam r" /><div className="pitch" /><div className="grain" /></div>
      <Top solid={solid} />
      <main>
        <Hero onStory={setStory} />
        <Features />
        <Squad onOpen={(list, i) => setProf({ list, i })} />
        <Matches />
        <Live />
        <Band />
        <News onOpen={setStory} />
        <Gallery onOpen={(list, i) => setView({ list, i })} />
        <Cta />
      </main>
      <Footer />

      <AnimatePresence>
        {prof && <Profile key="p" list={prof.list} index={prof.i} onClose={() => setProf(null)} onMove={(i) => setProf((v) => (v ? { ...v, i } : v))} />}
      </AnimatePresence>
      <AnimatePresence>
        {story && (
          <>
            <motion.div className="scrim" key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setStory(null)} />
            <motion.article className="reader" key="s2" role="dialog" aria-modal="true" aria-label={story.title} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }} transition={{ duration: 0.6, ease }}>
              <button className="x" onClick={() => setStory(null)} aria-label="Close story" autoFocus><X size={22} /></button>
              <img className="hero-img" src={story.image} alt="" />
              <div className="body">
                <div className="label gold">{story.category} · {story.date}</div>
                <h3>{story.title}</h3>
                {story.content.map((c, k) => <p key={k}>{c}</p>)}
              </div>
            </motion.article>
          </>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {photo && (
          <>
            <motion.div className="scrim" key="g1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPhoto(null)} />
            <button className="x" onClick={() => setPhoto(null)} aria-label="Close photo" autoFocus><X size={22} /></button>
            <motion.div className="lightbox" key="g2" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease }}>
              <AnimatePresence mode="wait">
                <motion.img key={photo.src} src={photo.src} alt={photo.alt} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35, ease }} />
              </AnimatePresence>
              {view && view.list.length > 1 && (
                <div className="lb-nav">
                  <button className="arrow" onClick={() => step(-1)} aria-label="Previous photo"><ArrowLeft size={20} /></button>
                  <span className="counter"><b>{String(view.i + 1).padStart(2, '0')}</b> / {String(view.list.length).padStart(2, '0')}</span>
                  <button className="arrow" onClick={() => step(1)} aria-label="Next photo"><ArrowRight size={20} /></button>
                </div>
              )}
              <p className="lb-cap">{photo.alt}</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
