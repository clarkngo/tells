// Glyphs for the "Read Python fast" track: each shows the shape a chunk
// of code makes, so the picture and the idiom stick together.
type Shape = () => preact.JSX.Element;

const d = (s: number) => ({ animationDelay: `${s}s` });
const v = (o: Record<string, string | number>) => o as Record<string, string>;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export const readPyShapes: Record<string, Shape> = {
  'count-freq': () => (
    <g>
      {[3, 1, 2, 4].map((h, i) => (
        <g>
          <rect class="g-tint" x={30 + i * 28} y={46 - h * 8} width={18} height={h * 8} rx={2} />
          <rect class="g-fill g-heap" style={d(i * 0.3)} x={30 + i * 28} y={46 - h * 8} width={18} height={6} rx={2} />
        </g>
      ))}
      <path class="g-line" d="M22 48 H138" />
    </g>
  ),
  'group-buckets': () => (
    <g>
      {range(3).map((i) => (
        <g>
          <path class="g-stroke" d={`M${28 + i * 40} 18 v26 h28 v-26`} />
          <circle class="g-fill g-bs" style={d(i * 0.5)} cx={42 + i * 40} cy={38} r={4} />
          {i !== 1 && <circle class="g-tint" cx={42 + i * 40} cy={29} r={4} />}
        </g>
      ))}
      <circle class="g-fill g-move" style={v({ '--dx': '0px', '--dy': '24px', '--t': '1.8s' })} cx={82} cy={6} r={4} />
    </g>
  ),
  'seen-set': () => (
    <g>
      {range(5).map((i) => (
        <circle class={i < 3 ? 'g-fill' : 'g-node'} cx={26 + i * 22} cy={28} r={7} />
      ))}
      {range(3).map((i) => <path class="g-draw" pathLength={100} style={d(i * 0.4)} d={`M${22 + i * 22} 28 l3 3 l6 -7`} />)}
      <path class="g-stroke" d="M128 14 h14 v28 h-14" />
    </g>
  ),
  'guard-exit': () => (
    <g>
      <path class="g-line" d="M18 28 H70" />
      <path class="g-node" d="M80 14 l14 14 l-14 14 l-14 -14 z" />
      <path class="g-flow" d="M94 28 H142" />
      <path class="g-flow" d="M80 14 V4 H142" />
      <path class="g-stroke" d="M142 4 l-5 -3 M142 4 l-5 3" />
    </g>
  ),
  'running-best': () => (
    <g>
      <path class="g-line" d="M18 44 L40 30 L58 38 L80 16 L100 32 L122 24 L142 40" />
      <path class="g-stroke g-dash" d="M18 16 H142" />
      <circle class="g-fill g-heap" cx={80} cy={16} r={5} />
    </g>
  ),
  'build-adjacency': () => (
    <g>
      {range(3).map((i) => (
        <g>
          <path class="g-line" d={`M22 ${14 + i * 14} H58`} />
          <circle class="g-node" cx={20} cy={14 + i * 14} r={3} />
          <circle class="g-node" cx={60} cy={14 + i * 14} r={3} />
        </g>
      ))}
      <path class="g-flow" d="M72 28 H92" />
      <path class="g-line" d="M110 14 L138 20 L122 44 Z" />
      {[[110, 14], [138, 20], [122, 44]].map(([x, y], i) => <circle class="g-fill g-bs" style={d(i * 0.4)} cx={x} cy={y} r={5} />)}
    </g>
  ),
  'queue-loop': () => (
    <g>
      <path class="g-stroke" d="M30 16 H130 M30 40 H130" />
      {range(4).map((i) => (
        <rect class="g-fill g-move" style={v({ '--dx': '-24px', '--dy': '0px', '--t': '1.6s', animationDelay: `${i * 0.1}s` })} x={50 + i * 22} y={20} width={16} height={16} rx={3} />
      ))}
      <path class="g-flow" d="M14 28 H28" />
    </g>
  ),
  'grid-neighbours': () => (
    <g>
      {range(3).map((r) => range(3).map((c) => (
        <rect class={r === 1 && c === 1 ? 'g-fill' : (r === 1 || c === 1) ? 'g-tint g-bs' : 'g-node'} x={53 + c * 18} y={1 + r * 18} width={16} height={16} rx={2} />
      )))}
    </g>
  ),
  'shrink-window': () => (
    <g>
      {range(7).map((i) => <rect class="g-node" x={16 + i * 19} y={20} width={16} height={16} rx={2} />)}
      <rect class="g-stroke g-sway" style={v({ '--dx': '19px', '--dy': '0px', '--t': '1.6s' })} x={32} y={16} width={76} height={24} rx={4} />
    </g>
  ),
  'halve-range': () => (
    <g>
      <path class="g-line" d="M16 28 H144" />
      {[[16, 144], [80, 144], [80, 112], [96, 112]].map(([a, b], i) => (
        <path class="g-stroke g-bs" style={d(i * 0.4)} d={`M${a} ${10 + i * 10} H${b}`} />
      ))}
      <circle class="g-fill" cx={104} cy={28} r={4} />
    </g>
  ),
  'stack-push-pop': () => (
    <g>
      <path class="g-stroke" d="M62 6 V50 H98 V6" />
      {range(3).map((i) => <rect class="g-node" x={66} y={38 - i * 11} width={28} height={9} rx={2} />)}
      <rect class="g-fill g-move" style={v({ '--dx': '0px', '--dy': '-16px', '--t': '1.4s' })} x={66} y={5} width={28} height={9} rx={2} />
    </g>
  ),
  'memo-cache': () => (
    <g>
      <rect class="g-node" x={24} y={12} width={44} height={32} rx={4} />
      <path class="g-line" d="M24 23 H68 M24 33 H68 M46 12 V44" />
      <rect class="g-fill g-bs" x={47} y={24} width={20} height={9} />
      <path class="g-flow" d="M72 28 H108" />
      <circle class="g-fill" cx={122} cy={28} r={9} />
    </g>
  ),
  'fill-table': () => (
    <g>
      {range(3).map((r) => range(5).map((c) => (
        <rect class="g-fill g-bs" style={d((r + c) * 0.25)} x={36 + c * 18} y={2 + r * 18} width={16} height={16} rx={2} />
      )))}
    </g>
  ),
  'choose-undo': () => (
    <g>
      <circle class="g-fill" cx={80} cy={8} r={5} />
      {[40, 80, 120].map((x, i) => (
        <g>
          <path class={i === 1 ? 'g-draw' : 'g-line'} pathLength={100} d={`M80 13 L${x} 44`} />
          <circle class={i === 1 ? 'g-fill g-bs' : 'g-node'} cx={x} cy={46} r={5} />
        </g>
      ))}
    </g>
  ),
  'base-case': () => (
    <g>
      {range(4).map((i) => (
        <rect class={i === 3 ? 'g-fill g-heap' : 'g-node'} x={44 + i * 10} y={6 + i * 11} width={72 - i * 20} height={8} rx={2} />
      ))}
    </g>
  ),
  'assemble-answer': () => (
    <g>
      {range(4).map((i) => (
        <rect class="g-fill g-move" style={v({ '--dx': `${(1.5 - i) * 8}px`, '--dy': '0px', '--t': '1.8s' })} x={24 + i * 32} y={20} width={18} height={16} rx={3} />
      ))}
      <path class="g-stroke" d="M18 46 H142" />
    </g>
  ),
};
