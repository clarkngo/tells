// Glyphs for the "Which AI tool when" track. Same 160×56 canvas and motion classes.
type Shape = () => preact.JSX.Element;

const d = (s: number) => ({ animationDelay: `${s}s` });
const v = (o: Record<string, string | number>) => o as Record<string, string>;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// A chat bubble with its tail on the left or right.
const Bubble = ({ x, y, w, h = 16, right = false }: { x: number; y: number; w: number; h?: number; right?: boolean }) => (
  <g>
    <rect class="g-node" x={x} y={y} width={w} height={h} rx={6} />
    <path class="g-node" d={right ? `M${x + w - 10} ${y + h - 1} l8 6 l-2 -7` : `M${x + 10} ${y + h - 1} l-8 6 l2 -7`} />
  </g>
);

export const aiToolShapes: Record<string, Shape> = {
  'just-ask': () => (
    <g>
      <Bubble x={14} y={8} w={70} />
      <Bubble x={76} y={32} w={70} right />
      <path class="g-draw" pathLength={100} d="M86 40 H134" />
    </g>
  ),
  'quick-search': () => (
    <g>
      <rect class="g-node" x={20} y={18} width={88} height={20} rx={10} />
      <path class="g-draw" pathLength={100} d="M32 28 H84" />
      <circle class="g-stroke" cx={128} cy={24} r={9} />
      <path class="g-stroke" d="M134 31 L142 39" />
      <circle class="g-fill g-heap" cx={128} cy={24} r={3} />
    </g>
  ),
  'thinking-mode': () => (
    <g>
      {range(5).map((i) => (
        <g>
          <circle class="g-fill g-bs" style={d(i * 0.35)} cx={20 + i * 26} cy={28} r={5} />
          {i < 4 && <path class="g-line" d={`M${26 + i * 26} 28 H${40 + i * 26}`} />}
        </g>
      ))}
      <path class="g-stroke g-bs" style={d(1.8)} d="M138 28 l6 6 l10 -12" />
    </g>
  ),
  'deep-research': () => (
    <g>
      {range(6).map((i) => (
        <g>
          <rect class="g-node" x={8} y={4 + i * 8.4} width={22} height={6} rx={1.5} />
          <path class="g-flow" d={`M30 ${7 + i * 8.4} C70 ${7 + i * 8.4} 80 28 110 28`} />
        </g>
      ))}
      <rect class="g-node" x={112} y={10} width={38} height={36} rx={3} />
      <path class="g-draw" pathLength={100} d="M118 20 H144 M118 28 H144 M118 36 H134" />
    </g>
  ),
  'bring-files': () => (
    <g>
      <g class="g-move" style={v({ '--dx': '58px', '--t': '2.2s' })}>
        <path class="g-node" d="M14 10 H34 L42 18 V46 H14 Z" />
        <path class="g-line" d="M19 26 H37 M19 33 H37 M19 40 H31" />
      </g>
      <Bubble x={86} y={14} w={60} h={26} />
    </g>
  ),
  'saved-context': () => (
    <g>
      <path class="g-node" d="M60 12 H78 L84 18 H112 V48 H60 Z" />
      {range(3).map((i) => <Bubble x={10 + i * 0} y={6 + i * 16} w={36} h={11} />)}
      {range(3).map((i) => <path class="g-flow" style={d(i * 0.2)} d={`M46 ${12 + i * 16} L60 30`} />)}
      <path class="g-flow" d="M112 30 H148" />
      <circle class="g-fill g-heap" cx={150} cy={30} r={4} />
    </g>
  ),
  'reusable-skill': () => (
    <g>
      <rect class="g-node" x={12} y={10} width={40} height={36} rx={4} />
      <path class="g-line" d="M20 20 H44 M20 28 H44 M20 36 H36" />
      {range(3).map((i) => (
        <g>
          <path class="g-flow" d={`M52 28 L${96} ${12 + i * 16}`} />
          <rect class="g-fill g-bs" style={d(i * 0.4)} x={98} y={6 + i * 16} width={48} height={12} rx={3} />
        </g>
      ))}
    </g>
  ),
  'app-connector': () => (
    <g>
      <circle class="g-node" cx={80} cy={28} r={12} />
      <circle class="g-fill g-heap" cx={80} cy={28} r={4} />
      {[[22, 12], [22, 44], [138, 12], [138, 44]].map(([x, y], i) => (
        <g>
          <path class="g-flow" style={d(i * 0.2)} d={`M${x} ${y} L80 28`} />
          <rect class="g-node" x={x - 10} y={y - 7} width={20} height={14} rx={3} />
        </g>
      ))}
    </g>
  ),
  'build-artifact': () => (
    <g>
      <rect class="g-node" x={44} y={6} width={72} height={44} rx={4} />
      <path class="g-line" d="M44 15 H116" />
      {range(4).map((i) => <rect class="g-fill g-ps" style={d(i * 0.25)} x={54 + i * 14} y={44 - (8 + i * 6)} width={9} height={8 + i * 6} rx={1.5} />)}
      <rect class="g-tint" x={102} y={24} width={8} height={20} rx={2} />
    </g>
  ),
  'coding-agent': () => (
    <g>
      {range(3).map((i) => (
        <path class="g-node" d={`M${14 + i * 22} ${10 + i * 4} h16 l6 6 v24 h-22 z`} />
      ))}
      <path class="g-stroke" d="M96 20 l-8 8 l8 8 M112 20 l8 8 l-8 8" />
      <path class="g-stroke g-bs" style={d(1)} d="M132 28 l6 6 l12 -14" />
    </g>
  ),
  'computer-agent': () => (
    <g>
      <rect class="g-node" x={24} y={6} width={112} height={44} rx={4} />
      <path class="g-line" d="M24 15 H136" />
      <rect class="g-line" x={36} y={22} width={56} height={9} rx={2} />
      <rect class="g-tint" x={100} y={36} width={26} height={9} rx={3} />
      <path class="g-fill g-move" style={v({ '--dx': '58px', '--dy': '12px', '--t': '2s' })} d="M54 26 l0 12 l3 -3 l3 6 l3 -1.5 l-3 -6 l4 0 z" />
    </g>
  ),
};
