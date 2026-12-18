// Glyphs for the 4D AI Fluency track. Each D has a shared motif
// (split, speech, lens, shield) with a variation per competency.
type Shape = () => preact.JSX.Element;

const d = (s: number) => ({ animationDelay: `${s}s` });
const v = (o: Record<string, string | number>) => o as Record<string, string>;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Person = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle class="g-node" cx={x} cy={y - 8} r={6} />
    <path class="g-node" d={`M${x - 10} ${y + 12} a10 10 0 0 1 20 0 z`} />
  </g>
);
const Bot = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect class="g-node" x={x - 10} y={y - 14} width={20} height={16} rx={4} />
    <circle class="g-fill" cx={x - 4} cy={y - 6} r={1.8} />
    <circle class="g-fill" cx={x + 4} cy={y - 6} r={1.8} />
    <path class="g-node" d={`M${x - 10} ${y + 12} a10 10 0 0 1 20 0 z`} />
  </g>
);
const Lens = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle class="g-stroke" cx={x} cy={y} r={10} />
    <path class="g-stroke" d={`M${x + 7} ${y + 7} l8 8`} />
  </g>
);
const Shield = ({ x = 80, y = 6 }: { x?: number; y?: number }) => (
  <path class="g-node" d={`M${x} ${y} l22 7 v12 c0 11 -11 18 -22 21 c-11 -3 -22 -10 -22 -21 v-12 z`} />
);

export const fluencyShapes: Record<string, Shape> = {
  // Delegation
  'problem-awareness': () => (
    <g>
      <circle class="g-stroke" cx={80} cy={28} r={20} />
      <circle class="g-stroke" cx={80} cy={28} r={11} />
      <circle class="g-fill g-heap" cx={80} cy={28} r={4} />
      <path class="g-flow" d="M14 28 H58" />
    </g>
  ),
  'platform-awareness': () => (
    <g>
      {range(3).map((i) => (
        <g>
          <rect class="g-node" x={14 + i * 48} y={12} width={36} height={30} rx={4} />
          <rect class="g-fill g-bs" style={d(i * 0.5)} x={22 + i * 48} y={20} width={20} height={4} rx={2} />
          <rect class="g-tint" x={22 + i * 48} y={28} width={12 + i * 4} height={4} rx={2} />
        </g>
      ))}
    </g>
  ),
  'task-delegation': () => (
    <g>
      <rect class="g-node" x={64} y={20} width={32} height={16} rx={3} />
      <path class="g-flow" d="M64 28 H38" />
      <path class="g-flow" d="M96 28 H122" />
      <Person x={24} y={30} />
      <Bot x={136} y={30} />
    </g>
  ),
  // Description
  'product-description': () => (
    <g>
      <Person x={22} y={30} />
      <path class="g-flow" d="M38 28 H70" />
      <rect class="g-node" x={74} y={8} width={44} height={40} rx={3} />
      <path class="g-draw" pathLength={100} d="M82 18 H110 M82 26 H110 M82 34 H100" />
      <rect class="g-tint" x={124} y={18} width={22} height={20} rx={3} />
    </g>
  ),
  'process-description': () => (
    <g>
      <Person x={22} y={30} />
      {range(4).map((i) => (
        <g>
          <circle class="g-fill g-bs" style={d(i * 0.4)} cx={56 + i * 26} cy={28} r={6} />
          {i < 3 && <path class="g-line" d={`M${62 + i * 26} 28 H${76 + i * 26}`} />}
        </g>
      ))}
    </g>
  ),
  'performance-description': () => (
    <g>
      <Person x={30} y={30} />
      <Bot x={130} y={30} />
      <rect class="g-node" x={52} y={8} width={56} height={18} rx={8} />
      <path class="g-draw" pathLength={100} d="M60 17 H100" />
      <path class="g-stroke g-sway" style={v({ '--dx': '0px', '--dy': '-4px', '--t': '1.2s' })} d="M70 40 q10 -8 20 0" />
    </g>
  ),
  // Discernment
  'product-discernment': () => (
    <g>
      <rect class="g-node" x={30} y={8} width={44} height={40} rx={3} />
      <path class="g-line" d="M38 18 H66 M38 26 H66 M38 34 H58" />
      <g class="g-sway" style={v({ '--dx': '-26px', '--dy': '0px', '--t': '2s' })}><Lens x={110} y={26} /></g>
      <path class="g-stroke g-bs" d="M132 40 l4 4 l8 -10" />
    </g>
  ),
  'process-discernment': () => (
    <g>
      {range(4).map((i) => (
        <circle class={i === 2 ? 'g-tint' : 'g-node'} cx={22 + i * 30} cy={28} r={6} />
      ))}
      <path class="g-line" d="M28 28 H46 M58 28 H76" />
      <path class="g-line g-dash" d="M88 28 H106" />
      <g class="g-sway" style={v({ '--dx': '-40px', '--t': '2.2s' })}><Lens x={132} y={24} /></g>
    </g>
  ),
  'performance-discernment': () => (
    <g>
      <Bot x={40} y={30} />
      <rect class="g-node" x={60} y={10} width={44} height={16} rx={7} />
      <path class="g-fill g-bs" d="M70 18 l4 4 l8 -8" />
      <path class="g-fill g-bs" style={d(0.4)} d="M84 18 l4 4 l8 -8" />
      <Lens x={130} y={26} />
    </g>
  ),
  // Diligence
  'creation-diligence': () => (
    <g>
      <Shield />
      <circle class="g-fill g-heap" cx={80} cy={26} r={5} />
      <path class="g-stroke g-faint" d="M18 28 H52 M108 28 H142" />
    </g>
  ),
  'transparency-diligence': () => (
    <g>
      <Shield />
      <path class="g-stroke" d="M68 26 q12 -10 24 0 q-12 10 -24 0" />
      <circle class="g-fill" cx={80} cy={26} r={3} />
      {range(2).map((i) => <circle class="g-stroke g-ring" style={d(i * 0.9)} cx={80} cy={26} r={40} />)}
    </g>
  ),
  'deployment-diligence': () => (
    <g>
      <Shield x={44} />
      <path class="g-draw" pathLength={100} d="M36 26 l6 6 l12 -14" />
      <path class="g-flow" d="M70 28 H112" />
      <rect class="g-node" x={116} y={14} width={30} height={28} rx={4} />
      <rect class="g-fill g-bs" style={d(0.8)} x={122} y={20} width={18} height={16} rx={2} />
    </g>
  ),
};
