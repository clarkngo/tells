// Hand-drawn request flows for system design reveals: a whiteboard sketch
// (Rough.js, fixed seed so it never jitters) plus a tiny step engine that
// moves requests through it. Colors come from CSS, so themes just work.
//
// A scene is static shapes + arrows; each step says where the dots are,
// which shapes are lit, which slots are filled and what notes show.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import rough from 'roughjs';
import type { Drawable } from 'roughjs/bin/core';

type Pt = [number, number];
type Tone = 'bad' | 'good' | 'pc' | 'muted';
type Shape = {
  id: string;
  kind: 'box' | 'db' | 'slot' | 'token' | 'cell';
  x: number; y: number; w: number; h: number; // center + size
  label?: string;
  sub?: string;     // second, smaller label line
  empty?: string;   // slot text while empty
};
type Arrow = { a: Pt; b: Pt; dash?: boolean; head?: boolean };
type Note = { x: number; y: number; t: string; c?: Tone; badge?: boolean };
type Dot = { k: string; at: Pt; c?: Tone };
type Step = {
  caption: string;
  dots?: Dot[];
  state?: Record<string, 'bad' | 'good' | 'hot' | 'idle'>;
  fill?: Record<string, string>; // slot/token id → text ('' for none); missing = empty
  notes?: Note[];
};
type Scene = { h: number; shapes: Shape[]; arrows: Arrow[]; texts?: Note[]; steps: Step[] };

const box = (id: string, x: number, y: number, label: string, sub?: string, w = 72, h = 52): Shape =>
  ({ id, kind: 'box', x, y, w, h, label, sub });
const db = (id: string, x: number, y: number, label: string, w = 64, h = 48): Shape =>
  ({ id, kind: 'db', x, y, w, h, label });
const badge = (x: number, t: string, c: Tone, y = 34): Note => ({ x, y, t, c, badge: true });
const note = (x: number, y: number, t: string, c: Tone = 'pc'): Note => ({ x, y, t, c });

// ---------------------------------------------------------------- cache
const CACHE: Scene = ((): Scene => {
  const R = 66, B = 90; // request lane, response lane
  const hit = { slot: 'user:42' };
  return {
    h: 140,
    shapes: [box('client', 46, 78, 'Client'), box('cache', 160, 78, 'Cache'), db('db', 274, 78, 'Database'),
      { id: 'slot', kind: 'slot', x: 160, y: 121, w: 56, h: 18, empty: 'empty' }],
    arrows: [{ a: [84, R], b: [120, R] }, { a: [198, R], b: [238, R] }, { a: [238, B], b: [200, B] }, { a: [120, B], b: [84, B] }],
    steps: [
      { caption: 'Two requests ask for the same profile, user:42.', dots: [{ k: 'a', at: [84, R] }] },
      { caption: 'Request 1 asks the cache first.', dots: [{ k: 'a', at: [120, R] }] },
      { caption: 'Miss. The cache doesn’t have user:42 yet.', dots: [{ k: 'a', at: [120, R] }], state: { cache: 'bad' }, notes: [badge(160, 'MISS', 'bad')] },
      { caption: 'So it goes on to the database. That’s the slow part.', dots: [{ k: 'a', at: [236, R] }], state: { cache: 'bad', db: 'hot' }, notes: [badge(160, 'MISS', 'bad'), note(274, 34, '~50 ms', 'bad')] },
      { caption: 'On the way back, the cache keeps a copy.', dots: [{ k: 'a', at: [200, B] }], fill: hit, notes: [note(274, 34, '~50 ms', 'bad')] },
      { caption: 'Request 1 is answered in about 52 ms.', dots: [{ k: 'a', at: [84, B] }], fill: hit, notes: [note(46, 34, '52 ms')] },
      { caption: 'Request 2 asks for user:42 again.', dots: [{ k: 'b', at: [84, R] }], fill: hit },
      { caption: 'Request 2 reaches the cache.', dots: [{ k: 'b', at: [120, R] }], fill: hit },
      { caption: 'Hit. The copy is already there.', dots: [{ k: 'b', at: [120, R] }], fill: hit, state: { cache: 'good', db: 'idle' }, notes: [badge(160, 'HIT', 'good')] },
      { caption: 'Answered in about 1 ms. The database never saw it.', dots: [{ k: 'b', at: [84, B] }], fill: hit, state: { cache: 'good', db: 'idle' }, notes: [badge(160, 'HIT', 'good'), note(46, 34, '1 ms')] },
      { caption: 'The tell: the same data gets read again and again, and a little staleness is OK.', fill: hit, state: { db: 'idle' }, notes: [note(46, 34, '1 ms')] },
    ],
  };
})();

// ---------------------------------------------------------------- message queue
const QUEUE: Scene = ((): Scene => {
  const Y = 78, cells = [120, 148, 176, 204]; // oldest job waits on the right
  const W: Pt = [276, 62];                     // a job being worked on
  const at = (k: string, x: number): Dot => ({ k, at: [x, Y] });
  return {
    h: 140,
    shapes: [box('web', 52, Y, 'Web app'), box('worker', 276, Y, 'Worker'),
      ...cells.map((x, i) => ({ id: `c${i}`, kind: 'cell' as const, x, y: Y, w: 24, h: 26 }))],
    arrows: [{ a: [90, Y], b: [104, Y] }, { a: [218, Y], b: [236, Y] }],
    texts: [note(162, 106, 'Queue', 'muted')],
    steps: [
      { caption: 'Every order needs a receipt email, and sending email is slow.' },
      { caption: 'A burst of 4 orders arrives at once.', dots: [1, 2, 3, 4].map((n) => ({ k: `j${n}`, at: [22 + n * 12, 62] as Pt })) },
      { caption: 'The web server drops each job on the queue and answers the shopper right away.',
        dots: [at('j1', 204), at('j2', 176), at('j3', 148), at('j4', 120)], notes: [note(52, 34, 'done in 5 ms')] },
      { caption: 'A worker takes the oldest job and sends its email.',
        dots: [{ k: 'j1', at: W }, at('j2', 176), at('j3', 148), at('j4', 120)], state: { worker: 'hot' }, notes: [note(276, 34, 'sending #1')] },
      { caption: 'Then the next one, at its own pace.',
        dots: [{ k: 'j2', at: W }, at('j3', 148), at('j4', 120)], state: { worker: 'hot' }, notes: [note(276, 34, 'sending #2')] },
      { caption: 'The worker crashes mid-email. The job isn’t lost: it goes back on the queue.',
        dots: [at('j2', 204), at('j3', 148), at('j4', 120)], state: { worker: 'bad' }, notes: [badge(276, 'CRASH', 'bad')] },
      { caption: 'It restarts and picks the same job up again.',
        dots: [{ k: 'j2', at: W }, at('j3', 148), at('j4', 120)], state: { worker: 'hot' }, notes: [note(276, 34, 'retry #2')] },
      { caption: 'The shopper never waited for any of it.',
        dots: [{ k: 'j3', at: W }, at('j4', 120)], state: { worker: 'hot', web: 'good' }, notes: [note(276, 34, 'sending #3')] },
      { caption: 'The tell: slow or bursty work nobody has to wait for, and it must not get lost.', dots: [{ k: 'j4', at: W }], notes: [note(276, 34, 'sending #4')] },
    ],
  };
})();

// ---------------------------------------------------------------- sharding
const SHARDING: Scene = ((): Scene => {
  const O: Pt = [104, 88], ys = [32, 88, 144];
  const to = (i: number): Pt => [228, ys[i]];
  return {
    h: 176,
    shapes: [box('app', 62, 88, 'App', undefined, 80),
      ...ys.map((y, i) => db(`s${i}`, 262, y, `Shard ${i}`, 60, 40))],
    arrows: ys.map((y) => ({ a: O, b: [230, y] as Pt })),
    steps: [
      { caption: 'One database can’t keep up with every user’s writes, so users are split across 3 shards.' },
      { caption: 'A write for user 7. The key picks the shard: 7 % 3 = 1.', dots: [{ k: 'u7', at: O }], notes: [note(62, 40, 'user 7 → 7 % 3 = 1')] },
      { caption: 'Only shard 1 does the work.', dots: [{ k: 'u7', at: to(1) }], state: { s1: 'hot' }, notes: [note(62, 40, 'user 7 → 7 % 3 = 1')] },
      { caption: 'A write for user 12: 12 % 3 = 0.', dots: [{ k: 'u12', at: O }], notes: [note(62, 40, 'user 12 → 12 % 3 = 0')] },
      { caption: 'Each shard holds and writes about a third of the users.', dots: [{ k: 'u12', at: to(0) }], state: { s0: 'hot' }, notes: [note(62, 40, 'user 12 → 12 % 3 = 0')] },
      { caption: 'The cost: a question about all users, like “how many signed up today?”…', dots: [0, 1, 2].map((i) => ({ k: `q${i}`, at: O })), notes: [note(62, 40, 'count all users')] },
      { caption: '…has to ask every shard and add up the answers.', dots: [0, 1, 2].map((i) => ({ k: `q${i}`, at: to(i) })), state: { s0: 'hot', s1: 'hot', s2: 'hot' }, notes: [note(62, 40, 'count all users')] },
      { caption: 'The tell: too much data or too many writes for one machine, and a key to split on.' },
    ],
  };
})();

// ---------------------------------------------------------------- replication
const REPLICAS: Scene = ((): Scene => {
  const ys = [32, 88, 144], X = 298;
  const from = (i: number): Pt => [100, 80 + i * 8];
  const to = (i: number): Pt => [212, ys[i]];
  const vals = (p: string, r1: string, r2: string, c: [Tone?, Tone?, Tone?] = []) =>
    [note(250, ys[0] + 15, p, c[0] ?? 'muted'), note(250, ys[1] + 15, r1, c[1] ?? 'muted'), note(250, ys[2] + 15, r2, c[2] ?? 'muted')];
  const old = vals('$10', '$10', '$10');
  return {
    h: 176,
    shapes: [box('app', 56, 88, 'App', undefined, 80),
      db('p', 250, ys[0], 'Primary', 72, 44), db('r1', 250, ys[1], 'Replica 1', 72, 44), db('r2', 250, ys[2], 'Replica 2', 72, 44)],
    arrows: [
      ...ys.map((_, i) => ({ a: from(i), b: [214, ys[i]] as Pt })),
      { a: [286, ys[0]], b: [X, ys[0]], head: false }, { a: [X, ys[0]], b: [X, ys[2]], dash: true, head: false },
      { a: [X, ys[1]], b: [288, ys[1]] }, { a: [X, ys[2]], b: [288, ys[2]] },
    ],
    steps: [
      { caption: 'Writes go to one primary. Two replicas keep copies of it and serve reads.', notes: old },
      { caption: 'Most of the traffic is reads.', dots: [{ k: 'a', at: from(1) }, { k: 'b', at: from(2) }], notes: old },
      { caption: 'They’re spread across the replicas, so the primary isn’t swamped.', dots: [{ k: 'a', at: to(1) }, { k: 'b', at: to(2) }], state: { r1: 'hot', r2: 'hot' }, notes: old },
      { caption: 'A price change. Writes always go to the primary.', dots: [{ k: 'w', at: from(0) }], notes: old },
      { caption: 'The primary has the new price.', dots: [{ k: 'w', at: to(0) }], state: { p: 'hot' }, notes: vals('$12', '$10', '$10', ['pc']) },
      { caption: 'Copying it to the replicas takes a moment. That’s replication lag.', dots: [{ k: 'c', at: [X, 60] }, { k: 'r', at: from(2) }], notes: vals('$12', '$10', '$10', ['pc']) },
      { caption: 'A read right now still sees the old price on replica 2.', dots: [{ k: 'c', at: [X, 70] }, { k: 'r', at: to(2), c: 'bad' }], state: { r2: 'bad' }, notes: vals('$12', '$10', '$10', ['pc', 'muted', 'bad']) },
      { caption: 'Then the replicas catch up.', dots: [{ k: 'c', at: [X, ys[2]] }], notes: vals('$12', '$12', '$12', ['pc', 'pc', 'pc']) },
      { caption: 'If the primary dies, a replica is promoted. Nothing is lost.', state: { p: 'bad', r1: 'good' }, notes: [...vals('down', 'primary', '$12', ['bad', 'good', 'pc'])] },
      { caption: 'The tell: far more reads than writes, or data that must survive a machine dying.', state: { p: 'idle', r1: 'good' }, notes: vals('', 'primary', '$12', [undefined, 'good', 'pc']) },
    ],
  };
})();

// ---------------------------------------------------------------- CDN
const CDN: Scene = ((): Scene => {
  const R = 66, B = 90;
  const got = { slot: 'logo.png' };
  return {
    h: 140,
    shapes: [box('user', 44, 78, 'Users', 'Tokyo'), box('edge', 150, 78, 'CDN edge', 'Tokyo'), box('origin', 278, 78, 'Origin', 'Virginia', 64),
      { id: 'slot', kind: 'slot', x: 150, y: 121, w: 60, h: 18, empty: 'empty' }],
    arrows: [{ a: [82, R], b: [112, R] }, { a: [188, R], b: [244, R], dash: true }, { a: [244, B], b: [190, B], dash: true }, { a: [112, B], b: [82, B] }],
    texts: [note(216, 118, '10,000 km', 'muted')],
    steps: [
      { caption: 'Users in Tokyo load a site whose servers are in Virginia.', dots: [{ k: 'a', at: [82, R] }] },
      { caption: 'The first visitor asks the nearby edge for logo.png.', dots: [{ k: 'a', at: [112, R] }] },
      { caption: 'Miss. This edge hasn’t served it yet.', dots: [{ k: 'a', at: [112, R] }], state: { edge: 'bad' }, notes: [badge(150, 'MISS', 'bad')] },
      { caption: 'So it fetches it from Virginia. Across an ocean, that’s slow.', dots: [{ k: 'a', at: [242, R] }], state: { edge: 'bad', origin: 'hot' }, notes: [badge(150, 'MISS', 'bad'), note(278, 34, '~180 ms', 'bad')] },
      { caption: 'The edge keeps a copy on the way back.', dots: [{ k: 'a', at: [190, B] }], fill: got, notes: [note(278, 34, '~180 ms', 'bad')] },
      { caption: 'The first visitor waited about 190 ms.', dots: [{ k: 'a', at: [82, B] }], fill: got, notes: [note(44, 34, '190 ms')] },
      { caption: 'Another visitor in Tokyo wants the same logo.', dots: [{ k: 'b', at: [82, R] }], fill: got },
      { caption: 'Hit. Same file for everyone, so the copy works for them too.', dots: [{ k: 'b', at: [112, R] }], fill: got, state: { edge: 'good', origin: 'idle' }, notes: [badge(150, 'HIT', 'good')] },
      { caption: 'Served from Tokyo in about 10 ms. Virginia never hears about it.', dots: [{ k: 'b', at: [82, B] }], fill: got, state: { edge: 'good', origin: 'idle' }, notes: [badge(150, 'HIT', 'good'), note(44, 34, '10 ms')] },
      { caption: 'The tell: the same files for everyone, and users far from your servers.', fill: got, state: { origin: 'idle' }, notes: [note(44, 34, '10 ms')] },
    ],
  };
})();

// ---------------------------------------------------------------- rate limiting
const LIMIT: Scene = ((): Scene => {
  const R = 58, B = 82, C: Pt = [82, R], L: Pt = [118, R], A: Pt = [242, R];
  const tok = (n: number) => Object.fromEntries([0, 1, 2].filter((i) => i < n).map((i) => [`t${i}`, '']));
  return {
    h: 150,
    shapes: [box('client', 44, 70, 'Client'), box('lim', 160, 70, 'Limiter', undefined, 80), box('api', 278, 70, 'API', undefined, 64),
      ...[0, 1, 2].map((i) => ({ id: `t${i}`, kind: 'token' as const, x: 140 + i * 20, y: 118, w: 14, h: 14 }))],
    arrows: [{ a: [82, R], b: [118, R] }, { a: [202, R], b: [244, R] }, { a: [118, B], b: [82, B] }],
    texts: [note(160, 142, 'tokens', 'muted')],
    steps: [
      { caption: 'Each client gets a bucket of 3 tokens. It refills 1 token a second.', fill: tok(3), dots: [{ k: 'a', at: C }] },
      { caption: 'Request 1 spends a token…', fill: tok(2), dots: [{ k: 'a', at: L }] },
      { caption: '…and goes through. Requests 2 and 3 are right behind it.', fill: tok(2), dots: [{ k: 'a', at: A }, { k: 'b', at: C }, { k: 'c', at: [70, R] }] },
      { caption: 'They spend the last two tokens.', fill: tok(0), dots: [{ k: 'b', at: A }, { k: 'c', at: A }], state: { api: 'hot' } },
      { caption: 'Request 4 arrives straight away.', fill: tok(0), dots: [{ k: 'd', at: C }] },
      { caption: 'The bucket is empty.', fill: tok(0), dots: [{ k: 'd', at: L }], state: { lim: 'bad' }, notes: [badge(160, 'EMPTY', 'bad')] },
      { caption: 'So it’s refused with 429 Too Many Requests. The API never sees it.', fill: tok(0), dots: [{ k: 'd', at: [82, B], c: 'bad' }], state: { lim: 'bad' }, notes: [note(44, 34, '429', 'bad')] },
      { caption: 'A second later, one token drips back in.', fill: tok(1), notes: [note(160, 34, '+1 token')] },
      { caption: 'Request 5 can go through again.', fill: tok(0), dots: [{ k: 'e', at: A }], state: { api: 'hot' } },
      { caption: 'The tell: one caller could hog or overwhelm a shared service, so cap how fast each one goes.', fill: tok(0) },
    ],
  };
})();

const FLOWS: Record<string, Scene> = {
  cache: CACHE, 'message-queue': QUEUE, sharding: SHARDING, 'read-replicas': REPLICAS, cdn: CDN, 'rate-limiting': LIMIT,
};
export const hasFlow = (slug: string) => slug in FLOWS;

// ---------------------------------------------------------------- drawing
const gen = rough.generator({ options: { seed: 11, roughness: 1.1, bowing: 1.2, strokeWidth: 1.4 } });

/** One Rough.js shape → <path>s; sketchy fills and outlines get separate classes. */
function Rough({ d }: { d: Drawable }) {
  return <>{d.sets.map((s) => <path class={s.type === 'fillSketch' ? 'r-fill' : 'r-line'} d={gen.opsToPath(s, 1)} />)}</>;
}

type Drawn = { shape: Shape; line: Drawable[]; full?: Drawable[] };

function draw(scene: Scene) {
  const shapes: Drawn[] = scene.shapes.map((s) => {
    const x0 = s.x - s.w / 2, y0 = s.y - s.h / 2;
    if (s.kind === 'db') {
      const rx = s.w / 2, top = y0 + 6, bot = y0 + s.h - 6;
      return { shape: s, line: [gen.ellipse(s.x, top, s.w, 12),
        gen.path(`M${s.x - rx} ${top} L${s.x - rx} ${bot} A${rx} 6 0 0 0 ${s.x + rx} ${bot} L${s.x + rx} ${top}`)] };
    }
    if (s.kind === 'token') {
      return { shape: s, line: [gen.circle(s.x, s.y, s.w, { strokeLineDash: [3, 3] })],
        full: [gen.circle(s.x, s.y, s.w, { fill: 'x', fillStyle: 'solid' })] };
    }
    if (s.kind === 'slot') {
      return { shape: s, line: [gen.rectangle(x0, y0, s.w, s.h, { strokeLineDash: [4, 4] })],
        full: [gen.rectangle(x0, y0, s.w, s.h, { fill: 'x', fillStyle: 'hachure', hachureGap: 4, hachureAngle: -45 })] };
    }
    return { shape: s, line: [gen.rectangle(x0, y0, s.w, s.h)] };
  });
  const arrows = scene.arrows.map(({ a, b, dash, head = true }) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
    const out = [gen.line(a[0], a[1], b[0], b[1], dash ? { strokeLineDash: [5, 5] } : {})];
    if (head) out.push(gen.linearPath([[b[0] - ux * 7 - uy * 5, b[1] - uy * 7 + ux * 5], b, [b[0] - ux * 7 + uy * 5, b[1] - uy * 7 - ux * 5]]));
    return out;
  });
  return { shapes, arrows };
}

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function Text({ n }: { n: Note }) {
  return <text class={`r-note ${n.c ?? ''} ${n.badge ? 'r-badge' : ''}`} x={n.x} y={n.y}>{n.t}</text>;
}

export default function Flow({ slug, hue }: { slug: string; hue: number }) {
  const scene = FLOWS[slug];
  const drawn = useMemo(() => scene && draw(scene), [scene]);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [run, setRun] = useState(0); // bumps on replay so dots remount at the start
  const timer = useRef<number>();
  const steps = scene?.steps;

  useEffect(() => {
    if (!steps || !playing) return;
    if (i >= steps.length - 1) { setPlaying(false); return; }
    timer.current = window.setTimeout(() => setI(i + 1), reduced() ? 2200 : i === 0 ? 1200 : 1600);
    return () => clearTimeout(timer.current);
  }, [i, playing, steps]);

  if (!scene || !drawn || !steps) return null;
  const st = steps[i];
  const done = !playing && i === steps.length - 1;
  const replay = () => { setRun(run + 1); setI(0); setPlaying(true); };
  const toggle = () => (done ? replay() : setPlaying(!playing));

  return (
    <figure class="flow" style={{ '--h': hue }}>
      <svg viewBox={`0 0 320 ${scene.h}`} role="img" aria-label={`Diagram: ${st.caption}`}>
        {drawn.arrows.map((a) => <g class="r-arrow">{a.map((d) => <Rough d={d} />)}</g>)}
        {drawn.shapes.map(({ shape: s, line, full }) => {
          const filled = full && st.fill && s.id in st.fill;
          const ly = s.kind === 'db' ? s.y + 3 : s.sub ? s.y - 2 : s.y + 4;
          return (
            <g class={`r-shape r-${s.kind} ${st.state?.[s.id] ?? ''} ${filled ? 'filled' : ''}`}>
              {(filled ? full! : line).map((d) => <Rough d={d} />)}
              {s.label && <text class="r-label" x={s.x} y={ly}>{s.label}</text>}
              {s.sub && <text class="r-sub" x={s.x} y={s.y + 12}>{s.sub}</text>}
              {s.kind === 'slot' && <text class="r-key" x={s.x} y={s.y + 3.5}>{filled ? st.fill![s.id] : s.empty}</text>}
            </g>
          );
        })}
        {scene.texts?.map((n) => <Text n={n} />)}
        {st.notes?.map((n) => <Text key={`${n.x},${n.y},${n.t}`} n={n} />)}
        {st.dots?.map((d) => (
          <circle key={`${run}-${d.k}`} class={`r-dot ${d.c ?? ''}`} r={5.5} style={{ transform: `translate(${d.at[0]}px, ${d.at[1]}px)` }} />
        ))}
      </svg>
      <figcaption>
        <span class="flow-step mono">{i + 1}/{steps.length}</span>
        <span aria-live="polite">{st.caption}</span>
        <button type="button" class="flow-btn" onClick={toggle}>{done ? 'Replay' : playing ? 'Pause' : 'Play'}</button>
      </figcaption>
    </figure>
  );
}
