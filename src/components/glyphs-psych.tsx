// Glyphs for the player psychology track. Same 160×56 canvas and motion classes.
// Social proof reuses the negotiation glyph, since it is the same idea.
type Shape = () => preact.JSX.Element;

const d = (s: number) => ({ animationDelay: `${s}s` });
const v = (o: Record<string, string | number>) => o as Record<string, string>;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Person = ({ x, y = 18, cls = 'g-fill' }: { x: number; y?: number; cls?: string }) => (
  <g class={cls}>
    <circle cx={x} cy={y} r={5} />
    <path d={`M${x - 8} ${y + 22} a8 9 0 0 1 16 0 z`} />
  </g>
);

export const psychShapes: Record<string, Shape> = {
  // Why people play
  competence: () => (
    <g>
      {range(6).map((i) => (
        <rect class="g-fill g-ps" style={d(i * 0.25)} x={20 + i * 20} y={48 - (8 + i * 7)} width={14} height={8 + i * 7} rx={2} />
      ))}
      <path class="g-line" d="M14 48 H146" />
    </g>
  ),
  autonomy: () => (
    <g>
      <path class="g-line" d="M14 28 H64 M64 28 L120 8 M64 28 H130 M64 28 L120 48" />
      {[8, 28, 48].map((y) => <circle class="g-node" cx={y === 28 ? 134 : 124} cy={y} r={5} />)}
      <circle class="g-fill g-sway" style={v({ '--dy': '20px', '--t': '1.8s' })} cx={124} cy={8} r={5} />
      <circle class="g-fill" cx={20} cy={28} r={6} />
    </g>
  ),
  relatedness: () => (
    <g>
      <Person x={46} />
      <Person x={114} />
      <path class="g-flow" d="M58 24 Q80 10 102 24" />
      <path class="g-fill g-heap" d="M80 34 c-3 -5 -10 -2 -7 3 l7 7 l7 -7 c3 -5 -4 -8 -7 -3 z" />
    </g>
  ),
  flow: () => (
    <g>
      <path class="g-line g-dash" d="M16 34 L144 4" />
      <path class="g-line g-dash" d="M16 52 L144 22" />
      <path class="g-draw" pathLength={100} d="M16 43 C40 40 50 34 70 32 S110 22 144 13" />
      <text class="g-fill g-faint" x={34} y={14} font-size="8">too hard</text>
      <text class="g-fill g-faint" x={96} y={50} font-size="8">too easy</text>
    </g>
  ),

  // Rewards
  'variable-reward': () => (
    <g>
      {range(6).map((i) => <rect class="g-node" x={16 + i * 22} y={16} width={18} height={24} rx={3} />)}
      {[[1, 0.3], [4, 1.1], [2, 1.7], [5, 0.7]].map(([i, t]) => (
        <rect class="g-fill g-bs" style={d(t)} x={18 + i * 22} y={18} width={14} height={20} rx={2} />
      ))}
    </g>
  ),
  'loss-aversion': () => (
    <g>
      <path class="g-line" d="M20 28 H140" />
      <rect class="g-tint" x={44} y={18} width={22} height={10} rx={2} />
      <text class="g-fill" x={55} y={14} font-size="9" text-anchor="middle">+1</text>
      <rect class="g-fill g-ps" x={94} y={28} width={22} height={20} rx={2} />
      <text class="g-fill" x={105} y={24} font-size="9" text-anchor="middle">−1</text>
    </g>
  ),
  'sunk-cost': () => (
    <g>
      <path class="g-line" d="M24 50 H136" />
      {range(5).map((i) => (
        <rect class="g-fill g-bs" style={d(i * 0.35)} x={36} y={42 - i * 8} width={26} height={6} rx={3} />
      ))}
      <path class="g-stroke" d="M84 28 H128 M120 20 l8 8 l-8 8" />
      <path class="g-stroke" d="M98 18 l20 20 M118 18 l-20 20" style={{ opacity: 0.5 }} />
    </g>
  ),
  'goal-gradient': () => (
    <g>
      <path class="g-line" d="M14 34 H136" />
      {[16, 46, 70, 90, 106, 118, 126].map((x, i) => (
        <circle class="g-fill g-bs" style={d(i * 0.22)} cx={x} cy={34} r={4} />
      ))}
      <path class="g-stroke" d="M140 44 V10" />
      <path class="g-fill" d="M140 10 h14 l-4 5 l4 5 h-14 z" />
    </g>
  ),

  // Mind shortcuts
  'cognitive-load': () => (
    <g>
      <rect class="g-node" x={96} y={14} width={48} height={28} rx={6} />
      {[0, 1, 2].map((i) => <rect class="g-fill" x={102 + i * 13} y={22} width={10} height={12} rx={2} />)}
      {range(4).map((i) => (
        <rect class="g-tint g-move" style={v({ '--dx': '62px', '--dy': '24px', '--t': '2.4s', animationDelay: `${i * 0.6}s` })}
          x={14} y={8 + (i % 2) * 14} width={10} height={12} rx={2} />
      ))}
    </g>
  ),
  'peak-end': () => (
    <g>
      <path class="g-line" d="M12 48 H148" />
      <path class="g-draw" pathLength={100} d="M14 40 L34 36 L50 38 L62 10 L74 36 L100 40 L120 34 L144 16" />
      <circle class="g-fill g-heap" cx={62} cy={10} r={4} />
      <circle class="g-fill g-heap" style={d(0.8)} cx={144} cy={16} r={4} />
    </g>
  ),
  'gamblers-fallacy': () => (
    <g>
      {range(5).map((i) => (
        <g>
          <rect class={i === 4 ? 'g-stroke' : 'g-node'} x={14 + i * 28} y={16} width={22} height={22} rx={4} />
          {i < 4 && <circle class="g-tint" cx={25 + i * 28} cy={27} r={4} />}
        </g>
      ))}
      <text class="g-fill g-bs" x={137} y={32} font-size="14" text-anchor="middle">?</text>
      <text class="g-fill g-faint" x={80} y={52} font-size="8" text-anchor="middle">each roll starts fresh</text>
    </g>
  ),

  // Social
  disinhibition: () => (
    <g>
      <circle class="g-node" cx={36} cy={28} r={16} />
      <path class="g-fill" d="M20 22 h32 v8 c-6 4 -10 -2 -16 0 c-6 -2 -10 4 -16 0 z" />
      <g class="g-bs">
        <path class="g-fill" d="M66 12 h74 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-60 l-8 7 v-7 h-6 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 z" />
        <text x={104} y={30} font-size="12" text-anchor="middle" style={{ fill: 'var(--bg)' }}>#@!%</text>
      </g>
    </g>
  ),
  tilt: () => (
    <g>
      <path class="g-line" d="M12 50 H148" />
      {[34, 28, 26, 18, 12, 8].map((h, i) => (
        <rect class={i < 2 ? 'g-tint' : 'g-fill g-bs'} style={d(i * 0.3)} x={18 + i * 22} y={50 - h} width={14} height={h} rx={2} />
      ))}
      <path class="g-stroke" d="M54 8 l6 6 l-6 4 l6 6" />
    </g>
  ),

  // Wellbeing and ethics
  'dark-pattern': () => (
    <g>
      <rect class="g-fill g-heap" x={24} y={14} width={60} height={22} rx={6} />
      <text x={54} y={29} font-size="10" text-anchor="middle" style={{ fill: 'var(--bg)' }}>BUY NOW</text>
      <text class="g-fill g-faint" x={54} y={48} font-size="5" text-anchor="middle">no thanks, I hate saving</text>
      <circle class="g-node" cx={122} cy={26} r={16} />
      <path class="g-stroke g-spin" style={v({ transformOrigin: '122px 26px', '--t': '1.2s' })} d="M122 26 V14" />
    </g>
  ),
  'problematic-play': () => (
    <g>
      <circle class="g-node" cx={40} cy={28} r={18} />
      <path class="g-stroke g-spin" style={v({ transformOrigin: '40px 28px', '--t': '1.4s' })} d="M40 28 V14" />
      <rect class="g-fill" x={84} y={18} width={56} height={22} rx={11} />
      <circle cx={98} cy={29} r={4} style={{ fill: 'var(--bg)' }} />
      <circle cx={126} cy={29} r={4} style={{ fill: 'var(--bg)' }} />
      {range(3).map((i) => <path class="g-tint g-bs" style={d(i * 0.4)} d={`M${92 + i * 16} 50 h10`} stroke="currentColor" stroke-width="3" />)}
    </g>
  ),
  'learned-helplessness': () => (
    <g>
      <rect class="g-fill" x={128} y={6} width={10} height={44} rx={2} />
      <circle class="g-fill g-sway" style={v({ '--dx': '58px', '--t': '0.9s' })} cx={60} cy={20} r={5} />
      <g class="g-faint">
        <Person x={30} y={26} cls="g-tint" />
      </g>
      <path class="g-line" d="M12 50 H148" />
    </g>
  ),

  // Research
  'say-do-gap': () => (
    <g>
      <path class="g-fill" d="M14 6 h50 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-34 l-6 6 v-6 h-10 a4 4 0 0 1 -4 -4 v-12 a4 4 0 0 1 4 -4 z" />
      <path class="g-stroke" d="M30 14 h24 m-6 -4 l6 4 l-6 4" style={{ stroke: 'var(--bg)' }} />
      {range(5).map((i) => (
        <ellipse class="g-fill g-bs" style={d(i * 0.3)} cx={84 + i * 14} cy={40 - i * 1 + (i % 2) * 6} rx={3} ry={4.5} />
      ))}
      <path class="g-line g-dash" d="M84 22 L150 22" />
    </g>
  ),
};
