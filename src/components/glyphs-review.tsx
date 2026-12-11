// Glyphs for the code review track. Same 160×56 canvas and motion classes.
// Off by one reuses the debugging basics glyph, since it is the same idea.
type Shape = () => preact.JSX.Element;

const d = (s: number) => ({ animationDelay: `${s}s` });
const v = (o: Record<string, string | number>) => o as Record<string, string>;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// A row of array cells.
const Row = ({ n = 7, x = 16, y = 20, w = 16, gap = 2 }: { n?: number; x?: number; y?: number; w?: number; gap?: number }) => (
  <g>{range(n).map((i) => <rect class="g-node" x={x + i * (w + gap)} y={y} width={w} height={w} rx={3} />)}</g>
);

export const reviewShapes: Record<string, Shape> = {
  // Bugs
  'stuck-loop': () => (
    <g>
      <Row />
      <path class="g-fill" d="M22 44 l6 -6 l6 6 z" />
      <path class="g-fill g-sway" style={v({ '--dx': '-6px', '--t': '0.5s' })} d="M58 44 l6 -6 l6 6 z" />
      <path class="g-stroke g-spin" style={v({ transformOrigin: '140px 28px', '--t': '1.6s' })} d="M140 18 a10 10 0 1 1 -9 6 m-3 -6 l3 6 l6 -2" />
    </g>
  ),
  'missing-visited': () => (
    <g>
      <path class="g-line" d="M30 28 L70 10 L110 28 L70 46 Z" />
      {[[30, 28], [70, 10], [110, 28], [70, 46]].map(([x, y]) => <circle class="g-node" cx={x} cy={y} r={6} />)}
      <circle class="g-fill g-move" style={v({ '--dx': '40px', '--dy': '-18px', '--t': '1.2s' })} cx={30} cy={28} r={4} />
      <circle class="g-fill g-move" style={v({ '--dx': '40px', '--dy': '18px', '--t': '1.2s', animationDelay: '0.6s' })} cx={70} cy={10} r={4} />
      <text class="g-fill g-bs" x={140} y={33} font-size="14" text-anchor="middle">∞</text>
    </g>
  ),
  'wrong-base-case': () => (
    <g>
      {range(5).map((i) => (
        <rect class={i === 0 ? 'g-stroke' : 'g-tint g-bs'} style={i ? d(i * 0.25) : undefined}
          x={44 + i * 0} y={44 - i * 9} width={72 - i * 10} height={7} rx={2} transform={`translate(${i * 5} 0)`} />
      ))}
      <path class="g-stroke g-bs" d="M28 40 l8 8 M36 40 l-8 8" />
      <text class="g-fill g-faint" x={130} y={48} font-size="8">base</text>
    </g>
  ),
  'mutates-input': () => (
    <g>
      <Row n={4} x={14} />
      <path class="g-flow" d="M90 28 H112" />
      <Row n={2} x={118} />
      {range(4).map((i) => <rect class="g-fill g-bs" style={d(i * 0.3)} x={16 + i * 18} y={22} width={12} height={12} rx={2} />)}
      <path class="g-stroke" d="M30 46 q30 10 60 0" />
    </g>
  ),
  'bad-starting-value': () => (
    <g>
      <path class="g-line" d="M14 28 H146" />
      {[-30, -18, -40, -10, -24].map((y, i) => <circle class="g-tint" cx={30 + i * 22} cy={28 - y / 2} r={4} />)}
      <rect class="g-fill g-heap" x={130} y={20} width={18} height={16} rx={3} />
      <text x={139} y={32} font-size="10" text-anchor="middle" style={{ fill: 'var(--bg)' }}>0</text>
    </g>
  ),

  // Complexity
  'hidden-quadratic': () => (
    <g>
      {range(6).map((i) => (
        <rect class="g-fill g-ps" style={d(i * 0.25)} x={24 + i * 20} y={50 - (4 + i * i * 1.3)} width={14} height={4 + i * i * 1.3} rx={2} />
      ))}
      <path class="g-line" d="M18 50 H146" />
    </g>
  ),
  'exponential-blowup': () => (
    <g>
      <path class="g-line" d="M80 8 L50 24 M80 8 L110 24 M50 24 L34 40 M50 24 L66 40 M110 24 L94 40 M110 24 L126 40" />
      <path class="g-line g-faint" d="M34 40 l-8 10 M34 40 l8 10 M66 40 l-8 10 M66 40 l8 10 M94 40 l-8 10 M94 40 l8 10 M126 40 l-8 10 M126 40 l8 10" />
      <circle class="g-fill" cx={80} cy={8} r={4} />
      {[[50, 24], [110, 24]].map(([x, y]) => <circle class="g-fill g-bs" style={d(0.3)} cx={x} cy={y} r={4} />)}
      {[34, 66, 94, 126].map((x) => <circle class="g-fill g-bs" style={d(0.7)} cx={x} cy={40} r={4} />)}
    </g>
  ),
  'sort-cost': () => (
    <g>
      {[30, 12, 40, 20, 34, 8, 26].map((h, i) => (
        <rect class="g-fill g-sway" style={v({ '--dx': `${([5, 1, 6, 2, 4, 0, 3][i] - i) * 18}px`, '--t': '2.6s' })}
          x={20 + i * 18} y={46 - h} width={14} height={h} rx={2} />
      ))}
      <path class="g-line" d="M14 48 H146" />
    </g>
  ),
  'linear-really': () => (
    <g>
      <Row n={8} x={8} w={16} />
      <path class="g-fill g-tp-r" style={v({ animationDirection: 'alternate' })} d="M136 46 l6 -6 l6 6 z" />
      <path class="g-fill" d="M10 46 l6 -6 l6 6 z" style={{ opacity: 0.5 }} />
      <path class="g-draw" pathLength={100} d="M16 52 H150" />
    </g>
  ),
  'hidden-space': () => (
    <g>
      {range(5).map((i) => (
        <rect class="g-tint g-bs" style={d(i * 0.3)} x={50} y={44 - i * 9} width={60} height={7} rx={2} />
      ))}
      <path class="g-stroke" d="M44 50 H116" />
      <path class="g-stroke g-bs" style={d(1.5)} d="M130 6 v8 M126 10 h8" />
    </g>
  ),

  // Judgment
  'right-structure': () => (
    <g>
      <Row n={4} x={10} />
      <path class="g-flow" d="M86 28 H104" />
      <path class="g-line" d="M134 10 L120 26 M134 10 L148 26 M120 26 L114 42 M120 26 L126 42" />
      <circle class="g-fill g-heap" cx={134} cy={10} r={5} />
      {[[120, 26], [148, 26], [114, 42], [126, 42]].map(([x, y]) => <circle class="g-node" cx={x} cy={y} r={4} />)}
    </g>
  ),
  'reuse-subproblems': () => (
    <g>
      {range(6).map((i) => <rect class="g-node" x={22 + i * 20} y={30} width={16} height={16} rx={3} />)}
      {range(6).map((i) => <rect class="g-fill g-bs" style={d(i * 0.3)} x={24 + i * 20} y={32} width={12} height={12} rx={2} />)}
      {range(4).map((i) => (
        <path class="g-stroke g-bs" style={d(0.6 + i * 0.3)} d={`M${30 + i * 20} 26 q10 -14 20 0 q10 -14 20 0`} />
      ))}
    </g>
  ),
  'stop-early': () => (
    <g>
      <Row n={8} x={8} />
      <rect class="g-fill g-bs" style={d(0.9)} x={64} y={22} width={12} height={12} rx={2} />
      <path class="g-fill g-move" style={v({ '--dx': '54px', '--t': '2.2s' })} d="M10 46 l6 -6 l6 6 z" />
      <rect class="g-tint" x={80} y={18} width={72} height={20} rx={4} />
    </g>
  ),
  'clearer-wins': () => (
    <g>
      <path class="g-line" d="M14 12 h20 M22 18 h30 M14 24 h12 M30 24 h16 M18 30 h28 M14 36 h34 M24 42 h20" />
      <path class="g-flow" d="M64 28 H92" />
      <path class="g-draw" pathLength={100} d="M106 20 H146" />
      <path class="g-draw" style={d(0.4)} pathLength={100} d="M106 30 H138" />
    </g>
  ),
  'approve-it': () => (
    <g>
      <rect class="g-node" x={50} y={8} width={60} height={40} rx={6} />
      {[16, 24, 32].map((y) => <path class="g-line" d={`M58 ${y} h${y === 24 ? 30 : 40}`} />)}
      <circle class="g-fill g-heap" cx={110} cy={44} r={10} />
      <path class="g-draw" pathLength={100} style={{ stroke: 'var(--bg)' }} d="M105 44 l4 4 l7 -8" />
    </g>
  ),
};
