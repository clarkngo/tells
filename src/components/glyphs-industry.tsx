// Glyphs for the maritime, OT, OT security, quantum and real outages tracks.
// Same 160×56 canvas and motion classes as the other glyph sets.
type Shape = () => preact.JSX.Element;

const d = (s: number) => ({ animationDelay: `${s}s` });
const v = (o: Record<string, string | number>) => o as Record<string, string>;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// A small ship seen from above, bow pointing right.
const Hull = ({ x, y, w = 34 }: { x: number; y: number; w?: number }) => (
  <path class="g-node" d={`M${x} ${y - 6} H${x + w - 10} L${x + w} ${y} L${x + w - 10} ${y + 6} H${x} Z`} />
);
// A side view of a hull on the water.
const SideHull = ({ x = 40, y = 30, w = 80 }: { x?: number; y?: number; w?: number }) => (
  <path class="g-node" d={`M${x} ${y} H${x + w} L${x + w - 10} ${y + 12} H${x + 8} Z`} />
);
const Water = ({ y = 34 }: { y?: number }) => <path class="g-flow" d={`M4 ${y} H156`} />;
// A rack-style box (controller, server).
const Box = ({ x, y, w = 28, h = 20 }: { x: number; y: number; w?: number; h?: number }) => (
  <rect class="g-node" x={x} y={y} width={w} height={h} rx={3} />
);

export const industryShapes: Record<string, Shape> = {
  // ---------- Maritime
  'give-way': () => (
    <g>
      <g class="g-sway" style={v({ '--dx': '0px', '--dy': '8px', '--t': '1.8s' })}><Hull x={14} y={20} /></g>
      <g transform="rotate(-90 110 40)"><Hull x={94} y={40} /></g>
      <path class="g-stroke g-faint" d="M52 20 H96" />
      <circle class="g-fill g-bs" cx={74} cy={20} r={4} />
    </g>
  ),
  'lights-shapes': () => (
    <g>
      <path class="g-line" d="M40 50 V10 M120 50 V14" />
      <circle class="g-fill g-bs" style={d(0)} cx={40} cy={16} r={5} />
      <circle class="g-fill g-bs" style={d(0.4)} cx={40} cy={30} r={5} />
      <circle class="g-tint" cx={120} cy={20} r={6} />
      <path class="g-tint" d="M120 28 l6 7 l-6 7 l-6 -7 z" />
      <circle class="g-tint" cx={120} cy={48} r={5} />
    </g>
  ),
  'under-keel': () => (
    <g>
      <SideHull y={14} />
      <Water y={18} />
      <path class="g-line" d="M4 50 Q40 44 80 48 T156 46" />
      <path class="g-stroke g-sway" style={v({ '--dx': '0px', '--dy': '-5px', '--t': '1.6s' })} d="M80 30 V44 M76 34 l4 -4 l4 4 M76 40 l4 4 l4 -4" />
    </g>
  ),
  'ship-stability': () => (
    <g>
      <g class="g-flip" style={v({ transformOrigin: '80px 34px' })}>
        <SideHull x={40} y={26} />
        <rect class="g-node" x={70} y={8} width={20} height={18} rx={2} />
        <circle class="g-fill" cx={80} cy={32} r={3.5} />
      </g>
      <path class="g-line g-dash" d="M80 4 V54" />
    </g>
  ),
  'passage-plan': () => (
    <g>
      <path class="g-tint" d="M70 40 q12 -10 24 0 q-12 10 -24 0" />
      <path class="g-draw" pathLength={100} d="M12 44 L40 20 L68 24 L104 16 L148 30" />
      {[[12, 44], [40, 20], [68, 24], [104, 16], [148, 30]].map(([x, y]) => <circle class="g-node" cx={x} cy={y} r={3.5} />)}
    </g>
  ),
  'distress-comms': () => (
    <g>
      <path class="g-node" d="M74 50 L80 18 L86 50 Z" />
      {[0, 0.6, 1.2].map((t) => <circle class="g-stroke g-ring" style={d(t)} cx={80} cy={18} r={30} />)}
      <circle class="g-fill" cx={80} cy={18} r={4} />
    </g>
  ),
  'pollution-rules': () => (
    <g>
      <SideHull x={20} y={18} w={70} />
      <Water y={30} />
      <path class="g-stroke" d="M84 22 H104 V30" />
      {range(3).map((i) => <circle class="g-fill g-move" style={v({ '--dx': '18px', '--dy': '14px', '--t': '1.8s', animationDelay: `${i * 0.5}s` })} cx={104} cy={34} r={3} />)}
      <path class="g-stroke" d="M126 34 l18 16 M144 34 l-18 16" />
    </g>
  ),
  'cargo-papers': () => (
    <g>
      {range(3).map((r) => range(4).map((c) => (
        <rect class={r === 0 && c === 2 ? 'g-fill g-bs' : 'g-node'} x={18 + c * 20} y={10 + r * 14} width={18} height={12} rx={1.5} />
      )))}
      <rect class="g-node" x={112} y={8} width={32} height={40} rx={3} />
      <path class="g-draw" pathLength={100} d="M118 18 H138 M118 26 H138 M118 34 H130" />
    </g>
  ),

  // ---------- Operational technology
  'plc-logic': () => (
    <g>
      <path class="g-line" d="M14 8 V48 M146 8 V48" />
      <path class="g-line" d="M14 20 H146 M14 38 H146" />
      <path class="g-stroke" d="M44 14 V26 M52 14 V26 M86 14 V26 M94 14 V26" />
      <circle class="g-stroke" cx={124} cy={20} r={6} />
      <circle class="g-fill g-bs" cx={124} cy={20} r={3.5} />
      <path class="g-flow" d="M14 20 H118" />
    </g>
  ),
  'scada-hmi': () => (
    <g>
      <rect class="g-node" x={56} y={6} width={48} height={32} rx={3} />
      <path class="g-line" d="M72 46 H88 M80 38 V46" />
      <path class="g-draw" pathLength={100} d="M62 30 L72 22 L82 26 L96 14" />
      {[[16, 14], [16, 42], [144, 14], [144, 42]].map(([x, y], i) => (
        <g>
          <path class="g-flow" d={`M${x} ${y} L${x < 80 ? 56 : 104} 22`} />
          <rect class="g-node" x={x - 7} y={y - 6} width={14} height={12} rx={2} />
          <circle class="g-fill g-bs" style={d(i * 0.4)} cx={x} cy={y} r={2.5} />
        </g>
      ))}
    </g>
  ),
  'control-loop': () => (
    <g>
      <path class="g-line g-dash" d="M8 22 H152" />
      <path class="g-draw" pathLength={100} d="M8 48 C30 48 34 8 52 10 S72 32 86 26 S110 20 124 22 S144 22 152 22" />
    </g>
  ),
  'field-devices': () => (
    <g>
      <path class="g-line" d="M8 40 H62 M98 40 H152" />
      <path class="g-node" d="M62 30 L80 40 L62 50 Z M98 30 L80 40 L98 50 Z" />
      <path class="g-stroke" d="M80 40 V20" />
      <rect class="g-node g-sway" style={v({ '--dx': '0px', '--dy': '-6px', '--t': '1.4s' })} x={70} y={10} width={20} height={10} rx={2} />
      <circle class="g-node" cx={30} cy={22} r={9} />
      <path class="g-stroke g-flip" style={v({ transformOrigin: '30px 22px' })} d="M30 22 L36 16" />
    </g>
  ),
  'safety-system': () => (
    <g>
      <path class="g-node" d="M80 6 L112 16 V30 C112 42 96 50 80 54 C64 50 48 42 48 30 V16 Z" />
      <path class="g-draw" pathLength={100} d="M66 30 L76 40 L96 20" />
      <path class="g-stroke g-faint" d="M14 28 H40 M120 28 H146" />
    </g>
  ),
  'field-protocols': () => (
    <g>
      <Box x={8} y={18} w={30} />
      {range(4).map((i) => <rect class="g-node" x={98 + i * 14} y={22} width={12} height={12} rx={2} />)}
      <path class="g-line" d="M38 28 H96" />
      <circle class="g-fill g-move" style={v({ '--dx': '56px', '--t': '1.6s' })} cx={40} cy={28} r={3.5} />
      <circle class="g-fill g-move" style={v({ '--dx': '-56px', '--t': '1.6s', animationDelay: '0.8s' })} cx={96} cy={28} r={3.5} />
    </g>
  ),
  'historian': () => (
    <g>
      <ellipse class="g-node" cx={26} cy={14} rx={16} ry={5} />
      <path class="g-node" d="M10 14 V42 A16 5 0 0 0 42 42 V14" />
      <path class="g-line" d="M54 48 H154" />
      {[10, 16, 14, 22, 26, 20, 30, 34].map((h, i) => (
        <rect class="g-fill g-ps" style={d(i * 0.2)} x={58 + i * 12} y={48 - h} width={8} height={h} rx={1.5} />
      ))}
    </g>
  ),
  'alarm-management': () => (
    <g>
      {range(6).map((i) => <rect class="g-tint g-bs" style={d(i * 0.15)} x={14 + i * 14} y={12} width={10} height={32} rx={2} />)}
      <path class="g-flow" d="M100 28 H118" />
      <path class="g-node" d="M134 10 L150 42 H118 Z" />
      <circle class="g-fill g-heap" cx={134} cy={34} r={3} />
    </g>
  ),

  // ---------- OT security
  'ot-segmentation': () => (
    <g>
      <rect class="g-stroke g-dash" x={6} y={8} width={60} height={40} rx={6} />
      <rect class="g-stroke g-dash" x={94} y={8} width={60} height={40} rx={6} />
      <path class="g-line" d="M66 28 H94" />
      <rect class="g-fill" x={76} y={20} width={8} height={16} rx={2} />
      {[[24, 22], [46, 34], [112, 22], [136, 34]].map(([x, y]) => <circle class="g-node" cx={x} cy={y} r={5} />)}
      <circle class="g-fill g-sway" style={v({ '--dx': '20px', '--t': '1.4s' })} cx={52} cy={28} r={3} />
    </g>
  ),
  'no-auth-protocol': () => (
    <g>
      <Box x={112} y={16} w={36} h={24} />
      <path class="g-line" d="M12 28 H112" />
      <rect class="g-node" x={58} y={18} width={20} height={20} rx={3} />
      <path class="g-stroke" d="M63 18 v-4 a5 5 0 0 1 10 0" />
      <circle class="g-fill g-move" style={v({ '--dx': '96px', '--t': '1.8s' })} cx={14} cy={28} r={4} />
    </g>
  ),
  'remote-access': () => (
    <g>
      <rect class="g-node" x={8} y={14} width={34} height={24} rx={3} />
      <path class="g-line" d="M18 44 H32" />
      <Box x={118} y={18} w={34} />
      <path class="g-flow" d="M42 26 C70 4 92 48 118 28" />
      <circle class="g-stroke g-ring" cx={135} cy={28} r={20} />
    </g>
  ),
  'patch-uptime': () => (
    <g>
      <path class="g-line" d="M8 28 H152" />
      {range(5).map((i) => <rect class="g-fill g-faint" x={14 + i * 30} y={22} width={22} height={12} rx={2} />)}
      <rect class="g-tint" x={128} y={14} width={26} height={28} rx={3} />
      <rect class="g-fill g-bs" x={134} y={22} width={14} height={12} rx={2} />
    </g>
  ),
  'ot-asset-inventory': () => (
    <g>
      {[[20, 16], [44, 40], [70, 18], [98, 40], [122, 16]].map(([x, y], i) => (
        <rect class={i === 3 ? 'g-tint' : 'g-node'} x={x - 8} y={y - 7} width={16} height={14} rx={2} />
      ))}
      <g class="g-sway" style={v({ '--dx': '96px', '--t': '3s' })}>
        <circle class="g-stroke" cx={26} cy={28} r={10} />
        <path class="g-stroke" d="M33 35 L40 42" />
      </g>
    </g>
  ),
  'removable-media': () => (
    <g>
      <rect class="g-stroke g-dash" x={84} y={6} width={70} height={44} rx={6} />
      <Box x={104} y={18} w={34} />
      <g class="g-move" style={v({ '--dx': '64px', '--t': '2.2s' })}>
        <rect class="g-fill" x={10} y={22} width={24} height={12} rx={2} />
        <rect class="g-node" x={34} y={24} width={8} height={8} rx={1} />
      </g>
    </g>
  ),
  'sis-attack': () => (
    <g>
      <path class="g-node" d="M80 6 L112 16 V30 C112 42 96 50 80 54 C64 50 48 42 48 30 V16 Z" />
      <path class="g-stroke g-bs" d="M70 20 L90 40 M90 20 L70 40" />
      <circle class="g-fill g-move" style={v({ '--dx': '34px', '--dy': '0px', '--t': '1.8s' })} cx={12} cy={28} r={4} />
    </g>
  ),
  'it-spillover': () => (
    <g>
      <rect class="g-node" x={8} y={10} width={52} height={36} rx={4} />
      {range(3).map((i) => <rect class="g-fill g-bs" style={d(i * 0.3)} x={14 + i * 15} y={20} width={11} height={16} rx={2} />)}
      <path class="g-flow" d="M60 28 H100" />
      <rect class="g-node" x={100} y={10} width={52} height={36} rx={4} />
      <rect class="g-fill" x={116} y={20} width={6} height={16} rx={1} />
      <rect class="g-fill" x={128} y={20} width={6} height={16} rx={1} />
    </g>
  ),

  // ---------- Quantum
  'superposition': () => (
    <g>
      <circle class="g-line" cx={80} cy={28} r={22} />
      <ellipse class="g-line g-dash" cx={80} cy={28} rx={22} ry={7} />
      <g class="g-spin" style={v({ transformOrigin: '80px 28px', '--t': '3.2s' })}>
        <path class="g-stroke" d="M80 28 L96 13" />
        <circle class="g-fill" cx={96} cy={13} r={3.5} />
      </g>
      <text class="g-fill g-faint" x={30} y={33} font-size="13" text-anchor="middle">0</text>
      <text class="g-fill g-faint" x={130} y={33} font-size="13" text-anchor="middle">1</text>
    </g>
  ),
  'qubit-entanglement': () => (
    <g>
      <path class="g-draw" pathLength={100} d="M44 28 C64 4 96 52 116 28" />
      <circle class="g-node" cx={36} cy={28} r={12} />
      <circle class="g-node" cx={124} cy={28} r={12} />
      <circle class="g-fill g-heap" cx={36} cy={28} r={5} />
      <circle class="g-fill g-heap" cx={124} cy={28} r={5} />
    </g>
  ),
  'measurement': () => (
    <g>
      <path class="g-line" d="M30 46 A50 50 0 0 1 130 46" />
      <g class="g-flip" style={v({ transformOrigin: '80px 46px' })}>
        <path class="g-stroke" d="M80 46 L112 18" />
      </g>
      {[0, 1].map((i) => <rect class="g-fill g-bs" style={d(i * 1.3)} x={i ? 140 : 8} y={20} width={12} height={12} rx={2} />)}
    </g>
  ),
  'interference': () => (
    <g>
      <path class="g-stroke g-faint" d="M6 20 C16 8 26 8 36 20 S56 32 66 20 S86 8 96 20 S116 32 126 20 S146 8 156 20" />
      <path class="g-stroke g-faint g-sway" style={v({ '--dx': '30px', '--t': '2s' })} d="M-24 36 C-14 24 -4 24 6 36 S26 48 36 36 S56 24 66 36 S86 48 96 36 S116 24 126 36 S146 48 156 36" />
      <path class="g-line" d="M6 50 H156" />
    </g>
  ),
  'decoherence': () => (
    <g>
      <circle class="g-stroke g-heap" cx={80} cy={28} r={10} />
      {range(8).map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return <circle class="g-fill g-move" style={v({ '--dx': `${Math.cos(a) * 44}px`, '--dy': `${Math.sin(a) * 18}px`, '--t': '2.4s', animationDelay: `${i * 0.15}s` })} cx={80} cy={28} r={2.5} />;
      })}
    </g>
  ),
  'error-correction': () => (
    <g>
      {range(3).map((r) => range(5).map((c) => (
        <circle class={(r + c) % 2 ? 'g-node' : 'g-tint'} cx={40 + c * 20} cy={12 + r * 16} r={5} />
      )))}
      <circle class="g-fill g-bs" cx={80} cy={28} r={5} />
      <rect class="g-stroke" x={30} y={4} width={100} height={48} rx={8} />
    </g>
  ),
  'shor-crypto': () => (
    <g>
      <rect class="g-node" x={58} y={24} width={44} height={28} rx={4} />
      <path class="g-stroke g-flip" style={v({ transformOrigin: '92px 24px' })} d="M68 24 V16 a12 12 0 0 1 24 0 V24" />
      <circle class="g-fill" cx={80} cy={37} r={3.5} />
      <text class="g-fill g-faint" x={24} y={34} font-size="11" text-anchor="middle">p×q</text>
      <text class="g-fill g-faint" x={136} y={34} font-size="11" text-anchor="middle">N</text>
    </g>
  ),
  'grover-search': () => (
    <g>
      <path class="g-line" d="M6 48 H154" />
      {range(9).map((i) => (
        i === 6
          ? <rect class="g-fill g-ps" x={10 + i * 16} y={8} width={10} height={40} rx={2} />
          : <rect class="g-tint" x={10 + i * 16} y={38} width={10} height={10} rx={2} />
      ))}
    </g>
  ),

  // ---------- Real outages
  'global-push': () => (
    <g>
      <circle class="g-node" cx={20} cy={28} r={8} />
      {range(5).map((i) => {
        const y = 8 + i * 10;
        return (
          <g>
            <path class="g-flow" d={`M28 28 L128 ${y}`} />
            <rect class="g-fill g-bs" style={d(0.3)} x={130} y={y - 4} width={14} height={8} rx={2} />
          </g>
        );
      })}
    </g>
  ),
  'manual-blast-radius': () => (
    <g>
      <rect class="g-node" x={8} y={16} width={40} height={24} rx={3} />
      <path class="g-stroke" d="M14 24 l5 4 l-5 4 M22 33 H30" />
      {range(3).map((r) => range(4).map((c) => (
        <rect class={c < 3 ? 'g-fill g-bs' : 'g-node'} style={d(0.2 + c * 0.15)} x={74 + c * 20} y={8 + r * 14} width={16} height={11} rx={2} />
      )))}
    </g>
  ),
  'untested-backups': () => (
    <g>
      <ellipse class="g-node" cx={42} cy={14} rx={18} ry={5} />
      <path class="g-node" d="M24 14 V42 A18 5 0 0 0 60 42 V14" />
      <path class="g-flow" d="M64 28 H104" />
      <rect class="g-stroke g-dash" x={108} y={10} width={40} height={36} rx={4} />
      <text class="g-fill g-bs" x={128} y={33} font-size="14" text-anchor="middle">?</text>
    </g>
  ),
  'cascading-overload': () => (
    <g>
      {range(5).map((i) => (
        <rect class="g-fill g-bs" style={d(i * 0.35)} x={10 + i * 30} y={18} width={20} height={20} rx={3} />
      ))}
      {range(4).map((i) => <path class="g-stroke g-faint" d={`M${30 + i * 30} 28 H${40 + i * 30}`} />)}
    </g>
  ),
  'hidden-dependency': () => (
    <g>
      {range(5).map((i) => <rect class="g-node" x={10 + i * 30} y={6} width={22} height={14} rx={2} />)}
      {range(5).map((i) => <path class="g-flow" d={`M${21 + i * 30} 20 L80 42`} />)}
      <circle class="g-fill g-heap" cx={80} cy={46} r={6} />
    </g>
  ),
  'time-bug': () => (
    <g>
      <circle class="g-node" cx={80} cy={28} r={22} />
      <path class="g-stroke" d="M80 28 V14" />
      <g class="g-spin" style={v({ transformOrigin: '80px 28px', '--t': '2s', animationDirection: 'reverse' })}>
        <path class="g-stroke" d="M80 28 L94 28" />
      </g>
      <text class="g-fill g-faint" x={28} y={33} font-size="11" text-anchor="middle">:60</text>
    </g>
  ),
  'cert-expired': () => (
    <g>
      <rect class="g-node" x={40} y={8} width={60} height={40} rx={3} />
      <path class="g-line" d="M48 18 H92 M48 26 H80" />
      <circle class="g-stroke" cx={86} cy={38} r={6} />
      <rect class="g-node" x={112} y={14} width={34} height={30} rx={3} />
      <path class="g-line" d="M112 22 H146" />
      <path class="g-stroke g-bs" d="M120 28 l12 10 M132 28 l-12 10" />
    </g>
  ),
  'old-code-new-context': () => (
    <g>
      <rect class="g-node g-faint" x={10} y={12} width={44} height={32} rx={4} />
      <path class="g-line" d="M16 22 H46 M16 30 H40" />
      <path class="g-flow" d="M56 28 H96" />
      <rect class="g-stroke" x={100} y={8} width={52} height={40} rx={4} />
      <rect class="g-fill g-bs" x={110} y={18} width={30} height={20} rx={3} />
    </g>
  ),
  'counter-limit': () => (
    <g>
      {range(8).map((i) => <rect class="g-node" x={12 + i * 17} y={18} width={15} height={20} rx={2} />)}
      {range(8).map((i) => <rect class="g-fill g-ps" style={d(i * 0.2)} x={14 + i * 17} y={20} width={11} height={16} rx={1.5} />)}
      <text class="g-fill g-faint" x={80} y={52} font-size="9" text-anchor="middle">2³¹ − 1</text>
    </g>
  ),
  'runaway-regex': () => (
    <g>
      <text class="g-fill g-faint" x={8} y={20} font-size="13">(a+)+$</text>
      {range(6).map((i) => (
        <path class="g-draw" pathLength={100} style={d(i * 0.2)} d={`M70 28 C${84 + i * 4} ${8 + i * 3} ${100 + i * 6} ${48 - i * 3} ${150} ${12 + i * 7}`} />
      ))}
    </g>
  ),
};
