import { useEffect, useState } from 'preact/hooks';
import { CHANGED, loadAttempts } from '../lib/storage';

// "Is this for me?" for the player psychology track: a short self-check that
// ranks real game-industry roles, plus what your drill results say so far.
// Answers stay in this browser only. This is a reflection aid, not a test.

const KEY = 'tells:v1:career-fit';

type Role = 'gur' | 'analyst' | 'ux' | 'safety' | 'clinician';

const ROLES: Record<Role, { name: string; hue: number }> = {
  gur: { name: 'Games user researcher', hue: 15 },
  analyst: { name: 'Player data analyst', hue: 200 },
  ux: { name: 'Player experience (UX) designer', hue: 160 },
  safety: { name: 'Player wellbeing / trust and safety', hue: 330 },
  clinician: { name: 'Licensed clinician who works with gamers', hue: 270 },
};

const QUESTIONS: { q: string; roles: Role[] }[] = [
  { q: 'I’d enjoy watching someone else play, quietly, without helping them.', roles: ['gur', 'ux'] },
  { q: 'I like turning messy notes into one clear finding with evidence.', roles: ['gur', 'analyst'] },
  { q: 'Spreadsheets, charts or basic statistics sound fun, not scary.', roles: ['analyst', 'gur'] },
  { q: 'I notice confusing menus and tutorials, and want to redesign them.', roles: ['ux'] },
  { q: 'It bothers me when games pressure people to spend or keep playing.', roles: ['safety'] },
  { q: 'I could read toxic chat logs all day and stay calm.', roles: ['safety'] },
  { q: 'I could tell a designer their favorite feature isn’t working, kindly.', roles: ['gur', 'ux'] },
  { q: 'I want to sit with one person and help them through something hard.', roles: ['clinician'] },
  { q: 'I’d spend 4 to 12 years on degrees and supervised practice to get there.', roles: ['clinician'] },
];

const SCALE = ['Not me', 'A bit', 'Very me'];

const THEMES: { name: string; slugs: string[] }[] = [
  { name: 'Why people play', slugs: ['competence', 'autonomy', 'relatedness', 'flow'] },
  { name: 'Rewards', slugs: ['variable-reward', 'loss-aversion', 'sunk-cost', 'goal-gradient'] },
  { name: 'Mind shortcuts', slugs: ['cognitive-load', 'peak-end', 'gamblers-fallacy'] },
  { name: 'Social', slugs: ['disinhibition', 'social-proof', 'tilt'] },
  { name: 'Wellbeing and ethics', slugs: ['dark-pattern', 'problematic-play', 'learned-helplessness'] },
  { name: 'Research', slugs: ['say-do-gap'] },
];

function load(): (number | null)[] {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (Array.isArray(a)) return QUESTIONS.map((_, i) => (typeof a[i] === 'number' ? a[i] : null));
  } catch { /* storage unavailable */ }
  return QUESTIONS.map(() => null);
}

function save(a: (number | null)[]) {
  try { localStorage.setItem(KEY, JSON.stringify(a)); } catch { /* not kept */ }
}

function drillStats() {
  const all = loadAttempts().filter((a) => a.track === 'player-psychology');
  const right = (xs: typeof all) => xs.filter((a) => a.picked === a.answer).length;
  const days = new Set(all.map((a) => new Date(a.at).toDateString())).size;
  const themes = THEMES.map((t) => {
    const xs = all.filter((a) => t.slugs.includes(a.answer));
    return { name: t.name, n: xs.length, acc: xs.length ? right(xs) / xs.length : 0 };
  });
  return { n: all.length, acc: all.length ? right(all) / all.length : 0, days, themes };
}

export default function CareerFit({ drillHref }: { drillHref: string }) {
  const [ans, setAns] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const [stats, setStats] = useState<ReturnType<typeof drillStats> | null>(null);

  useEffect(() => {
    setAns(load());
    const refresh = () => setStats(drillStats());
    refresh();
    addEventListener(CHANGED, refresh);
    return () => removeEventListener(CHANGED, refresh);
  }, []);

  const pick = (i: number, v: number) =>
    setAns((prev) => {
      const next = prev.slice();
      next[i] = next[i] === v ? null : v;
      save(next);
      return next;
    });

  const answered = ans.filter((a) => a !== null).length;
  const score = (Object.keys(ROLES) as Role[]).map((r) => {
    const qs = QUESTIONS.map((q, i) => ({ q, a: ans[i] })).filter((x) => x.q.roles.includes(r));
    const got = qs.reduce((s, x) => s + (x.a ?? 0), 0);
    return { r, pct: got / (qs.length * 2) };
  }).sort((a, b) => b.pct - a.pct);

  return (
    <div class="fit">
      <section class="fit-block">
        <h2>Quick self-check</h2>
        <p class="muted">Nine statements. Answer as you are now, not as you wish you were. Saved only in this browser.</p>
        <ol class="fit-qs">
          {QUESTIONS.map((x, i) => (
            <li>
              <p>{x.q}</p>
              <div class="fit-scale" role="radiogroup" aria-label={x.q}>
                {SCALE.map((label, v) => (
                  <button type="button" role="radio" aria-checked={ans[i] === v}
                    class={`fit-opt ${ans[i] === v ? 'on' : ''}`} onClick={() => pick(i, v)}>{label}</button>
                ))}
              </div>
            </li>
          ))}
        </ol>
        {answered < QUESTIONS.length ? (
          <p class="muted">{QUESTIONS.length - answered} left to see your closest roles.</p>
        ) : (
          <div class="fit-result" aria-live="polite">
            <h3>Your closest roles right now</h3>
            {score.map(({ r, pct }) => (
              <div class="fit-bar" style={{ '--h': ROLES[r].hue }}>
                <a href={`#role-${r}`}>{ROLES[r].name}</a>
                <span class="fit-track"><span style={{ width: `${Math.round(pct * 100)}%` }} /></span>
                <span class="mono muted">{Math.round(pct * 100)}%</span>
              </div>
            ))}
            <p class="muted">A rough pointer to read about first, not a verdict. Interests change once you try the work.</p>
          </div>
        )}
      </section>

      <section class="fit-block">
        <h2>What your drills say</h2>
        {!stats || stats.n === 0 ? (
          <p class="muted">No player psychology drills yet. <a href={drillHref}>Do a 10-question drill</a> and come back.</p>
        ) : (
          <>
            <p>
              <strong>{stats.n}</strong> {stats.n === 1 ? 'answer' : 'answers'} over <strong>{stats.days}</strong> {stats.days === 1 ? 'day' : 'days'},{' '}
              <strong>{Math.round(stats.acc * 100)}%</strong> right.
              {stats.days >= 5
                ? ' Coming back on several days without being pushed is one of the best signs of real interest.'
                : ' The real test is whether you keep coming back on your own. Check again in a week or two.'}
            </p>
            <ul class="fit-themes">
              {stats.themes.filter((t) => t.n).map((t) => (
                <li><span>{t.name}</span><span class="mono muted">{Math.round(t.acc * 100)}% · {t.n}</span></li>
              ))}
            </ul>
            <p class="muted">Notice which themes you found yourself curious about, not only the ones you scored well on.</p>
          </>
        )}
      </section>
    </div>
  );
}
