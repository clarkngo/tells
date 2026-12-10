// Glyphs for the AI-901 "Foundry code" patterns: a small code window on the
// left, and on the right what that code sends or gets back.
type Shape = () => preact.JSX.Element;

const d = (s: number) => ({ animationDelay: `${s}s` });
const v = (o: Record<string, string | number>) => o as Record<string, string>;

// Code window with one highlighted line (the call that matters).
const Code = ({ hot = 1 }: { hot?: number }) => (
  <g>
    <rect class="g-node" x={8} y={6} width={62} height={44} rx={5} />
    {[0, 1, 2, 3].map((i) => (
      <rect class={i === hot ? 'g-fill' : 'g-tint'} x={14 + (i % 2) * 6} y={13 + i * 9} width={i === hot ? 46 : 34 - i * 3} height={4} rx={2} />
    ))}
  </g>
);
const Arrow = () => <path class="g-flow" d="M74 28 H96" />;
const Bubble = ({ x, y, w = 40, cls = 'g-fill' }: { x: number; y: number; w?: number; cls?: string }) => (
  <path class={cls} d={`M${x} ${y} h${w} a4 4 0 0 1 4 4 v10 a4 4 0 0 1 -4 4 h-${w - 10} l-6 5 v-5 h-4 a4 4 0 0 1 -4 -4 v-10 a4 4 0 0 1 4 -4 z`} />
);

export const codeShapes: Record<string, Shape> = {
  'code-responses': () => (
    <g><Code hot={1} /><Arrow /><g class="g-bs"><Bubble x={104} y={16} /></g></g>
  ),
  'code-conversation': () => (
    <g>
      <Code hot={2} /><Arrow />
      {[0, 1, 2].map((i) => <g class="g-bs" style={d(i * 0.45)}><Bubble x={104 + (i % 2) * 8} y={4 + i * 16} w={30} cls={i % 2 ? 'g-tint' : 'g-fill'} /></g>)}
    </g>
  ),
  'code-agent-version': () => (
    <g>
      <Code hot={0} /><Arrow />
      {[0, 1, 2].map((i) => (
        <rect class={i === 2 ? 'g-fill g-bs' : 'g-tint'} style={i === 2 ? d(0.3) : undefined} x={104 + i * 6} y={10 + i * 6} width={30} height={30} rx={5} />
      ))}
    </g>
  ),
  'code-agent-client': () => (
    <g>
      <Code hot={1} /><Arrow />
      <circle class="g-fill g-heap" cx={124} cy={20} r={7} />
      <path class="g-fill" d="M110 46 a14 12 0 0 1 28 0 z" />
      <circle class="g-stroke g-ring" cx={124} cy={30} r={22} />
    </g>
  ),
  'code-image-input': () => (
    <g>
      <rect class="g-node" x={8} y={10} width={40} height={36} rx={4} />
      <path class="g-tint" d="M12 40 l10 -12 l8 8 l6 -6 l8 10 z" />
      <circle class="g-tint" cx={38} cy={18} r={4} />
      <path class="g-fill g-move" style={v({ '--dx': '64px', '--t': '2.2s' })} d="M52 22 h12 v12 h-12 z" />
      <circle class="g-node" cx={128} cy={28} r={16} />
      <circle class="g-fill g-heap" cx={128} cy={28} r={6} />
    </g>
  ),
  'code-images-generate': () => (
    <g>
      <Code hot={1} /><Arrow />
      <rect class="g-node" x={104} y={8} width={46} height={40} rx={4} />
      <g class="g-bs">
        <path class="g-fill" d="M108 44 l12 -16 l10 10 l8 -8 l8 14 z" />
        <circle class="g-fill" cx={140} cy={18} r={5} />
      </g>
    </g>
  ),
  'code-text-analytics': () => (
    <g>
      {[0, 1, 2].map((i) => <rect class="g-tint" x={10} y={12 + i * 12} width={70 - i * 10} height={6} rx={3} />)}
      <rect class="g-fill g-bs" x={34} y={24} width={26} height={6} rx={3} />
      <Arrow />
      {[0, 1].map((i) => <rect class="g-fill g-bs" style={d(0.4 + i * 0.3)} x={104} y={16 + i * 14} width={44 - i * 10} height={9} rx={4} />)}
    </g>
  ),
  'code-speech-sdk': () => (
    <g>
      <rect class="g-fill" x={14} y={12} width={12} height={22} rx={6} />
      <path class="g-stroke" d="M10 28 a10 10 0 0 0 20 0 M20 38 v8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect class="g-fill g-ps" style={d(i * 0.15)} x={40 + i * 8} y={28 - [6, 12, 8, 14, 5][i]} width={4} height={[6, 12, 8, 14, 5][i] * 2} rx={2} />
      ))}
      <path class="g-flow" d="M84 28 H102" />
      {[0, 1, 2].map((i) => <rect class="g-tint g-bs" style={d(0.5 + i * 0.25)} x={108} y={14 + i * 10} width={40 - i * 8} height={5} rx={2} />)}
    </g>
  ),
  'code-voice-live': () => (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect class="g-fill g-ps" style={d(i * 0.12)} x={14 + i * 8} y={20} width={4} height={16} rx={2} />
      ))}
      <path class="g-flow" d="M66 22 H98" />
      <path class="g-flow" style={{ animationDirection: 'reverse' }} d="M98 34 H66" />
      <circle class="g-fill g-heap" cx={122} cy={28} r={12} />
      <circle class="g-stroke g-ring" cx={122} cy={28} r={24} />
    </g>
  ),
  'code-cu-analyze': () => (
    <g>
      <path class="g-node" d="M10 6 h30 l10 10 v34 h-40 z" />
      {[0, 1, 2].map((i) => <rect class="g-tint" x={16} y={20 + i * 8} width={26} height={4} rx={2} />)}
      <path class="g-flow" d="M56 28 H80" />
      <rect class="g-node" x={84} y={8} width={66} height={40} rx={4} />
      {[0, 1, 2].map((i) => (
        <g class="g-bs" style={d(i * 0.35)}>
          <rect class="g-tint" x={90} y={14 + i * 11} width={20} height={7} rx={2} />
          <rect class="g-fill" x={114} y={14 + i * 11} width={30} height={7} rx={2} />
        </g>
      ))}
    </g>
  ),
};
