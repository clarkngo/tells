// Loads every track at build time and validates it. Any bad entry fails the build.
import { z } from 'astro/zod';
import type { Pattern, Problem, Term, Track } from './types';
import { patterns as dsaPatterns } from '../data/tracks/dsa/patterns';
import { patterns as sdPatterns } from '../data/tracks/system-design/patterns';
import { patterns as aiEngPatterns } from '../data/tracks/ai-engineering/patterns';
import { patterns as agentPatterns } from '../data/tracks/ai-agents/patterns';
import { patterns as debugPatterns } from '../data/tracks/debugging/patterns';
import { patterns as dsPatterns } from '../data/tracks/data-science/patterns';
import { patterns as fpPatterns } from '../data/tracks/first-principles/patterns';
import { patterns as ctxPatterns } from '../data/tracks/context-engineering/patterns';
import { patterns as specPatterns } from '../data/tracks/spec-driven/patterns';
import { patterns as fePatterns } from '../data/tracks/frontend/patterns';
import { patterns as bePatterns } from '../data/tracks/backend/patterns';
import { patterns as garchPatterns } from '../data/tracks/garch/patterns';
import { glossary as dataScienceGlossary } from '../data/tracks/data-science/glossary';
import { glossary as garchGlossary } from '../data/tracks/garch/glossary';
import { patterns as ai901Patterns } from '../data/tracks/ai-901/patterns';
import { glossary as ai901Glossary } from '../data/tracks/ai-901/glossary';
import { patterns as discPatterns } from '../data/tracks/disc/patterns';
import { glossary as discGlossary } from '../data/tracks/disc/glossary';
import { patterns as gamePatterns } from '../data/tracks/game-design/patterns';
import { glossary as gameGlossary } from '../data/tracks/game-design/glossary';
import { patterns as engPatterns } from '../data/tracks/engineering-judgment/patterns';
import { glossary as engGlossary } from '../data/tracks/engineering-judgment/glossary';
import { patterns as talkPatterns } from '../data/tracks/hard-conversations/patterns';
import { glossary as talkGlossary } from '../data/tracks/hard-conversations/glossary';
import { patterns as socioPatterns } from '../data/tracks/sociomateriality/patterns';
import { glossary as socioGlossary } from '../data/tracks/sociomateriality/glossary';
import { patterns as dsbPatterns } from '../data/tracks/dsa-basics/patterns';
import { glossary as dsbGlossary } from '../data/tracks/dsa-basics/glossary';
import { patterns as stbPatterns } from '../data/tracks/stats-basics/patterns';
import { glossary as stbGlossary } from '../data/tracks/stats-basics/glossary';
import { patterns as mlbPatterns } from '../data/tracks/ml-basics/patterns';
import { glossary as mlbGlossary } from '../data/tracks/ml-basics/glossary';
import { patterns as dwbPatterns } from '../data/tracks/dev-workflow-basics/patterns';
import { glossary as dwbGlossary } from '../data/tracks/dev-workflow-basics/glossary';
import { patterns as tobPatterns } from '../data/tracks/tech-org-basics/patterns';
import { glossary as tobGlossary } from '../data/tracks/tech-org-basics/glossary';
import { patterns as llmbPatterns } from '../data/tracks/llm-basics/patterns';
import { glossary as llmbGlossary } from '../data/tracks/llm-basics/glossary';
import { patterns as webbPatterns } from '../data/tracks/web-basics/patterns';
import { glossary as webbGlossary } from '../data/tracks/web-basics/glossary';
import { patterns as wpbPatterns } from '../data/tracks/web-page-basics/patterns';
import { glossary as wpbGlossary } from '../data/tracks/web-page-basics/glossary';
import { patterns as dbbPatterns } from '../data/tracks/debugging-basics/patterns';
import { glossary as dbbGlossary } from '../data/tracks/debugging-basics/glossary';
import { patterns as thbPatterns } from '../data/tracks/thinking-basics/patterns';
import { glossary as thbGlossary } from '../data/tracks/thinking-basics/glossary';
import { patterns as rqbPatterns } from '../data/tracks/requirements-basics/patterns';
import { glossary as rqbGlossary } from '../data/tracks/requirements-basics/glossary';
import { patterns as tsbPatterns } from '../data/tracks/time-series-basics/patterns';
import { glossary as tsbGlossary } from '../data/tracks/time-series-basics/glossary';
import { patterns as lsbPatterns } from '../data/tracks/listening-basics/patterns';
import { glossary as lsbGlossary } from '../data/tracks/listening-basics/glossary';
import { patterns as plbPatterns } from '../data/tracks/play-basics/patterns';
import { glossary as plbGlossary } from '../data/tracks/play-basics/glossary';
import { patterns as crPatterns } from '../data/tracks/code-review/patterns';
import { glossary as crGlossary } from '../data/tracks/code-review/glossary';
import { glossary as pydsaGlossary } from '../data/tracks/python-dsa/glossary';
import { patterns as rpyPatterns } from '../data/tracks/read-python/patterns';
import { glossary as rpyGlossary } from '../data/tracks/read-python/glossary';
import { patterns as outPatterns } from '../data/tracks/outages/patterns';
import { glossary as outGlossary } from '../data/tracks/outages/glossary';
import { patterns as marPatterns } from '../data/tracks/maritime/patterns';
import { glossary as marGlossary } from '../data/tracks/maritime/glossary';
import { patterns as otPatterns } from '../data/tracks/ot/patterns';
import { glossary as otGlossary } from '../data/tracks/ot/glossary';
import { patterns as otsPatterns } from '../data/tracks/ot-security/patterns';
import { glossary as otsGlossary } from '../data/tracks/ot-security/glossary';
import { patterns as aifPatterns } from '../data/tracks/ai-fluency/patterns';
import { glossary as aifGlossary } from '../data/tracks/ai-fluency/glossary';
import { patterns as aitPatterns } from '../data/tracks/ai-tools/patterns';
import { glossary as aitGlossary } from '../data/tracks/ai-tools/glossary';
import { patterns as qcPatterns } from '../data/tracks/quantum/patterns';
import { glossary as qcGlossary } from '../data/tracks/quantum/glossary';
import { patterns as ppPatterns } from '../data/tracks/player-psychology/patterns';
import { glossary as ppGlossary } from '../data/tracks/player-psychology/glossary';
import { patterns as secPatterns } from '../data/tracks/security/patterns';
import { glossary as secGlossary } from '../data/tracks/security/glossary';
import { patterns as dbsPatterns } from '../data/tracks/databases/patterns';
import { glossary as dbsGlossary } from '../data/tracks/databases/glossary';
import { patterns as cdoPatterns } from '../data/tracks/cloud-devops/patterns';
import { glossary as cdoGlossary } from '../data/tracks/cloud-devops/glossary';
import { patterns as prdPatterns } from '../data/tracks/product-thinking/patterns';
import { glossary as prdGlossary } from '../data/tracks/product-thinking/glossary';
import { patterns as negPatterns } from '../data/tracks/negotiation/patterns';
import { glossary as negGlossary } from '../data/tracks/negotiation/glossary';

const problemSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  prompt: z.string().min(20),
  tells: z.array(z.string().min(1)).min(1),
  constraints: z.string().optional(),
  answer: z.string(),
  decoys: z.array(z.string()).length(3),
  why: z.string(),
  trap: z.string(),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  leetcode: z.string().url().optional(),
  kind: z.enum(['bug', 'complexity', 'better', 'comment', 'pattern', 'chunk']).optional(),
  code: z.array(z.object({
    label: z.string().optional(),
    src: z.string().min(1),
    mark: z.array(z.number().int().positive()).optional(),
    focus: z.array(z.number().int().positive()).optional(),
  })).min(1).max(2).optional(),
  labels: z.record(z.string(), z.string().min(1)).optional(),
  uses: z.string().optional(),
});

function loadProblems(files: Record<string, unknown>): Problem[] {
  return Object.entries(files).flatMap(([file, data]) =>
    z.array(problemSchema).parse(data, { path: [file] }),
  );
}

function check(slug: string, patterns: Pattern[], problems: Problem[]) {
  const live = new Set(patterns.filter((p) => p.live).map((p) => p.slug));
  const ids = new Set<string>();
  const errors: string[] = [];
  for (const p of problems) {
    const where = `[${slug}/${p.id}]`;
    if (ids.has(p.id)) errors.push(`${where} duplicate id`);
    ids.add(p.id);
    if (!live.has(p.answer)) errors.push(`${where} answer "${p.answer}" is not a live pattern`);
    for (const d of p.decoys) if (!live.has(d)) errors.push(`${where} decoy "${d}" is not a live pattern`);
    if (new Set([p.answer, ...p.decoys]).size !== 4) errors.push(`${where} answer and decoys must be 4 distinct patterns`);
    for (const t of p.tells) if (!p.prompt.includes(t)) errors.push(`${where} tell "${t}" not found in prompt`);
    checkCode(where, p, errors);
  }
  if (errors.length) throw new Error(`Problem bank errors:\n${errors.join('\n')}`);
}

// Code review questions: the code, highlighted lines, choice labels and the
// DSA pattern they link to must all line up.
function checkCode(where: string, p: Problem, errors: string[]) {
  const choices = [p.answer, ...p.decoys];
  if (p.kind && !p.code) errors.push(`${where} kind "${p.kind}" needs code`);
  if (p.code) {
    if (!p.kind) errors.push(`${where} code needs a kind`);
    const want = p.kind === 'better' ? 2 : 1;
    if (p.kind && p.code.length !== want) errors.push(`${where} kind "${p.kind}" needs ${want} code block${want > 1 ? 's' : ''}`);
    p.code.forEach((b, i) => {
      const n = b.src.split('\n').length;
      for (const m of b.mark ?? []) if (m > n) errors.push(`${where} code block ${i + 1} marks line ${m}, but has only ${n} lines`);
      for (const f of b.focus ?? []) if (f > n) errors.push(`${where} code block ${i + 1} focuses line ${f}, but has only ${n} lines`);
      if (b.focus && b.mark?.some((m) => !b.focus!.includes(m))) errors.push(`${where} code block ${i + 1} marks a line outside its focus`);
      if (b.src.includes('\t')) errors.push(`${where} code block ${i + 1} uses tabs; use spaces`);
    });
    if (!p.code.some((b) => b.mark?.length)) errors.push(`${where} code marks no lines to highlight`);
    if (p.kind === 'chunk' && !p.code.some((b) => b.focus?.length)) errors.push(`${where} kind "chunk" needs focus lines`);
  }
  if (p.labels) {
    const keys = Object.keys(p.labels);
    if (keys.length !== 4 || !choices.every((c) => keys.includes(c))) errors.push(`${where} labels must cover exactly the answer and 3 decoys`);
    if (new Set(Object.values(p.labels).map((l) => l.trim().toLowerCase())).size !== keys.length) errors.push(`${where} labels must be distinct`);
  }
  if (p.uses && !dsaLive.has(p.uses)) errors.push(`${where} uses "${p.uses}", which is not a live DSA pattern`);
}

const dsaLive = new Set(dsaPatterns.filter((p) => p.live).map((p) => p.slug));

function checkGlossary(slug: string, glossary: Term[]) {
  const keys = new Set<string>();
  const errors: string[] = [];
  for (const t of glossary) {
    if (!t.def.trim()) errors.push(`[${slug} glossary] "${t.term}" has no definition`);
    for (const k of [t.term, ...(t.aliases ?? [])]) {
      if (keys.has(k.toLowerCase())) errors.push(`[${slug} glossary] "${k}" is listed twice`);
      keys.add(k.toLowerCase());
    }
  }
  if (errors.length) throw new Error(`Glossary errors:\n${errors.join('\n')}`);
}

function makeTrack(
  meta: Pick<Track, 'slug' | 'name' | 'short' | 'tagline'>,
  patterns: Pattern[],
  files: Record<string, unknown>,
  glossary: Term[] = [],
): Track {
  const problems = loadProblems(files);
  check(meta.slug, patterns, problems);
  checkGlossary(meta.slug, glossary);
  return { ...meta, patterns, problems, glossary };
}

export const dsa = makeTrack(
  { slug: 'dsa', name: 'Data structures & algorithms', short: 'DSA',
    tagline: 'Read a coding problem, name the algorithm pattern.' },
  dsaPatterns,
  import.meta.glob('../data/tracks/dsa/problems/*.json', { eager: true, import: 'default' }),
);

export const systemDesign = makeTrack(
  { slug: 'system-design', name: 'System design', short: 'System design',
    tagline: 'Read a scenario, name the building block it needs.' },
  sdPatterns,
  import.meta.glob('../data/tracks/system-design/problems/*.json', { eager: true, import: 'default' }),
);

export const aiEngineering = makeTrack(
  { slug: 'ai-engineering', name: 'AI engineering', short: 'AI eng',
    tagline: 'Read an LLM product problem, name the technique it needs.' },
  aiEngPatterns,
  import.meta.glob('../data/tracks/ai-engineering/problems/*.json', { eager: true, import: 'default' }),
);

export const aiAgents = makeTrack(
  { slug: 'ai-agents', name: 'AI agents', short: 'Agents',
    tagline: 'Read an agent scenario, name the design pattern it calls for.' },
  agentPatterns,
  import.meta.glob('../data/tracks/ai-agents/problems/*.json', { eager: true, import: 'default' }),
);

export const debugging = makeTrack(
  { slug: 'debugging', name: 'Systems debugging', short: 'Debugging',
    tagline: 'Read a production symptom, name the likely cause or the move to make.' },
  debugPatterns,
  import.meta.glob('../data/tracks/debugging/problems/*.json', { eager: true, import: 'default' }),
);

export const dataScience = makeTrack(
  { slug: 'data-science', name: 'Data science', short: 'Data science',
    tagline: 'Read a use case, name the model, algorithm or statistical method it needs.' },
  dsPatterns,
  import.meta.glob('../data/tracks/data-science/problems/*.json', { eager: true, import: 'default' }),
  dataScienceGlossary,
);

export const firstPrinciples = makeTrack(
  { slug: 'first-principles', name: 'First principles', short: 'Principles',
    tagline: 'Read a situation, name the law of engineering that explains it.' },
  fpPatterns,
  import.meta.glob('../data/tracks/first-principles/problems/*.json', { eager: true, import: 'default' }),
);

export const frontend = makeTrack(
  { slug: 'frontend', name: 'Frontend', short: 'Frontend',
    tagline: 'Read a web app problem, name the rendering or UI technique it needs.' },
  fePatterns,
  import.meta.glob('../data/tracks/frontend/problems/*.json', { eager: true, import: 'default' }),
);

export const backend = makeTrack(
  { slug: 'backend', name: 'Backend', short: 'Backend',
    tagline: 'Read an API or database problem, name the technique that fixes it.' },
  bePatterns,
  import.meta.glob('../data/tracks/backend/problems/*.json', { eager: true, import: 'default' }),
);

export const contextEngineering = makeTrack(
  { slug: 'context-engineering', name: 'Prompt & context engineering', short: 'Context',
    tagline: 'Read what goes wrong in a prompt or context window, name the fix.' },
  ctxPatterns,
  import.meta.glob('../data/tracks/context-engineering/problems/*.json', { eager: true, import: 'default' }),
);

export const specDriven = makeTrack(
  { slug: 'spec-driven', name: 'Spec-driven development', short: 'Specs',
    tagline: 'Read a coding-agent workflow problem, name the spec practice it needs.' },
  specPatterns,
  import.meta.glob('../data/tracks/spec-driven/problems/*.json', { eager: true, import: 'default' }),
);

export const garch = makeTrack(
  { slug: 'garch', name: 'Volatility modeling (GARCH)', short: 'GARCH',
    tagline: 'A deep dive: read a volatility problem, name the GARCH variant, test or step it needs.' },
  garchPatterns,
  import.meta.glob('../data/tracks/garch/problems/*.json', { eager: true, import: 'default' }),
  garchGlossary,
);

export const ai901 = makeTrack(
  { slug: 'ai-901', name: 'Azure AI Fundamentals (AI-901)', short: 'AI-901',
    tagline: 'Exam prep: read a scenario, name the responsible AI principle, model, setting or Foundry capability it needs.' },
  ai901Patterns,
  import.meta.glob('../data/tracks/ai-901/problems/*.json', { eager: true, import: 'default' }),
  ai901Glossary,
);

export const disc = makeTrack(
  { slug: 'disc', name: 'Communication styles (DISC)', short: 'DISC',
    tagline: 'Read how someone works, name their DISC style, then pick how to adapt your message.' },
  discPatterns,
  import.meta.glob('../data/tracks/disc/problems/*.json', { eager: true, import: 'default' }),
  discGlossary,
);

export const gameDesign = makeTrack(
  { slug: 'game-design', name: 'Game design', short: 'Games',
    tagline: 'Read a design problem, name the kind of fun, what an encounter tests, the systems fix or the process move.' },
  gamePatterns,
  import.meta.glob('../data/tracks/game-design/problems/*.json', { eager: true, import: 'default' }),
  gameGlossary,
);

export const engineeringJudgment = makeTrack(
  { slug: 'engineering-judgment', name: 'Engineering judgment', short: 'Eng judgment',
    tagline: 'Read a work or interview situation, name the call a good engineer makes: junior habits, design choices, risk and team moves.' },
  engPatterns,
  import.meta.glob('../data/tracks/engineering-judgment/problems/*.json', { eager: true, import: 'default' }),
  engGlossary,
);

export const hardConversations = makeTrack(
  { slug: 'hard-conversations', name: 'Hard conversations at work', short: 'Conversations',
    tagline: 'Read a tense moment at work, name the move: handle conflict, give and take feedback, meet pushback, be the expert.' },
  talkPatterns,
  import.meta.glob('../data/tracks/hard-conversations/problems/*.json', { eager: true, import: 'default' }),
  talkGlossary,
);

export const sociomateriality = makeTrack(
  { slug: 'sociomateriality', name: 'Sociomateriality', short: 'Sociomateriality',
    tagline: 'Read a workplace, technology or research case, name the lens: entanglement, affordance, actor-network ideas and their neighbours.' },
  socioPatterns,
  import.meta.glob('../data/tracks/sociomateriality/problems/*.json', { eager: true, import: 'default' }),
  socioGlossary,
);

// Basics tracks: easier warm-ups, suggested after a low score on their harder track.
export const dsaBasics = makeTrack(
  { slug: 'dsa-basics', name: 'Data structures basics', short: 'DS basics',
    tagline: 'Easier warm-up for DSA: name the data structure an everyday situation needs, or how its work grows (Big-O).' },
  dsbPatterns,
  import.meta.glob('../data/tracks/dsa-basics/problems/*.json', { eager: true, import: 'default' }),
  dsbGlossary,
);

export const statsBasics = makeTrack(
  { slug: 'stats-basics', name: 'Statistics basics', short: 'Stats basics',
    tagline: 'Easier warm-up for data science: name the average, the shape of the data or the reasoning trap.' },
  stbPatterns,
  import.meta.glob('../data/tracks/stats-basics/problems/*.json', { eager: true, import: 'default' }),
  stbGlossary,
);

export const mlBasics = makeTrack(
  { slug: 'ml-basics', name: 'Machine learning basics', short: 'ML basics',
    tagline: 'Easier warm-up for AI-901: name the kind of ML task, the training step or the data problem.' },
  mlbPatterns,
  import.meta.glob('../data/tracks/ml-basics/problems/*.json', { eager: true, import: 'default' }),
  mlbGlossary,
);

export const devWorkflowBasics = makeTrack(
  { slug: 'dev-workflow-basics', name: 'Developer workflow basics', short: 'Dev basics',
    tagline: 'Easier warm-up for engineering judgment: git, pull requests, review, tests, CI, flags and asking for help well.' },
  dwbPatterns,
  import.meta.glob('../data/tracks/dev-workflow-basics/problems/*.json', { eager: true, import: 'default' }),
  dwbGlossary,
);

export const techOrgBasics = makeTrack(
  { slug: 'tech-org-basics', name: 'Technology and organizations basics', short: 'Org basics',
    tagline: 'Easier warm-up for sociomateriality: name, in plain words, how tools, routines and people shape each other at work.' },
  tobPatterns,
  import.meta.glob('../data/tracks/tech-org-basics/problems/*.json', { eager: true, import: 'default' }),
  tobGlossary,
);

export const llmBasics = makeTrack(
  { slug: 'llm-basics', name: 'How LLMs work', short: 'LLM basics',
    tagline: 'Easier warm-up for AI engineering, context and agents: tokens, context windows, temperature, embeddings and why models make things up.' },
  llmbPatterns,
  import.meta.glob('../data/tracks/llm-basics/problems/*.json', { eager: true, import: 'default' }),
  llmbGlossary,
);

export const webBasics = makeTrack(
  { slug: 'web-basics', name: 'How the web works', short: 'Web basics',
    tagline: 'Easier warm-up for system design and backend: clients, servers, DNS, HTTP, caches and databases.' },
  webbPatterns,
  import.meta.glob('../data/tracks/web-basics/problems/*.json', { eager: true, import: 'default' }),
  webbGlossary,
);

export const webPageBasics = makeTrack(
  { slug: 'web-page-basics', name: 'HTML, CSS and JavaScript basics', short: 'Page basics',
    tagline: 'Easier warm-up for frontend: tags, the DOM, the box model, layout, events and fetching data.' },
  wpbPatterns,
  import.meta.glob('../data/tracks/web-page-basics/problems/*.json', { eager: true, import: 'default' }),
  wpbGlossary,
);

export const debuggingBasics = makeTrack(
  { slug: 'debugging-basics', name: 'Debugging basics', short: 'Bug basics',
    tagline: 'Easier warm-up for debugging: read the error, reproduce it, narrow it down and fix the cause.' },
  dbbPatterns,
  import.meta.glob('../data/tracks/debugging-basics/problems/*.json', { eager: true, import: 'default' }),
  dbbGlossary,
);

export const thinkingBasics = makeTrack(
  { slug: 'thinking-basics', name: 'Clear thinking basics', short: 'Think basics',
    tagline: 'Easier warm-up for first principles: assumptions, cause and effect, base rates and breaking problems into parts.' },
  thbPatterns,
  import.meta.glob('../data/tracks/thinking-basics/problems/*.json', { eager: true, import: 'default' }),
  thbGlossary,
);

export const requirementsBasics = makeTrack(
  { slug: 'requirements-basics', name: 'Requirements basics', short: 'Spec basics',
    tagline: 'Easier warm-up for spec-driven development: needs, acceptance criteria, scope, edge cases and vague words.' },
  rqbPatterns,
  import.meta.glob('../data/tracks/requirements-basics/problems/*.json', { eager: true, import: 'default' }),
  rqbGlossary,
);

export const timeSeriesBasics = makeTrack(
  { slug: 'time-series-basics', name: 'Time series basics', short: 'Series basics',
    tagline: 'Easier warm-up for GARCH: trend, seasonality, noise, moving averages, volatility and percent change.' },
  tsbPatterns,
  import.meta.glob('../data/tracks/time-series-basics/problems/*.json', { eager: true, import: 'default' }),
  tsbGlossary,
);

export const listeningBasics = makeTrack(
  { slug: 'listening-basics', name: 'Listening basics', short: 'Listen basics',
    tagline: 'Easier warm-up for DISC and hard conversations: reflect back, ask open questions, let people finish.' },
  lsbPatterns,
  import.meta.glob('../data/tracks/listening-basics/problems/*.json', { eager: true, import: 'default' }),
  lsbGlossary,
);

export const playBasics = makeTrack(
  { slug: 'play-basics', name: 'Game design basics', short: 'Play basics',
    tagline: 'Easier warm-up for game design: core loops, clear goals, feedback, difficulty, choices and rewards.' },
  plbPatterns,
  import.meta.glob('../data/tracks/play-basics/problems/*.json', { eager: true, import: 'default' }),
  plbGlossary,
);

export const codeReview = makeTrack(
  { slug: 'code-review', name: 'Code review', short: 'Code review',
    tagline: 'Read a solution to a coding problem and judge it like a senior reviewer: spot the bug, name the cost, pick the better version, leave the right comment.' },
  crPatterns,
  import.meta.glob('../data/tracks/code-review/problems/*.json', { eager: true, import: 'default' }),
  crGlossary,
);

export const pythonDsa = makeTrack(
  { slug: 'python-dsa', name: 'DSA in Python', short: 'DSA in Python',
    tagline: 'Read a short Python solution and name the algorithm pattern it uses, so you can recognise it in your own code.' },
  dsaPatterns,
  import.meta.glob('../data/tracks/python-dsa/problems/*.json', { eager: true, import: 'default' }),
  pydsaGlossary,
);

export const readPython = makeTrack(
  { slug: 'read-python', name: 'Read Python fast', short: 'Read Python',
    tagline: 'See a medium-sized Python solution as a few chunks, not 25 lines: name what the highlighted chunk does (count, guard, shrink the window, choose and undo).' },
  rpyPatterns,
  import.meta.glob('../data/tracks/read-python/problems/*.json', { eager: true, import: 'default' }),
  rpyGlossary,
);

export const outages = makeTrack(
  { slug: 'outages', name: 'Real outages', short: 'Outages',
    tagline: 'Read what really went wrong at a real company and name the failure pattern behind it.' },
  outPatterns,
  import.meta.glob('../data/tracks/outages/problems/*.json', { eager: true, import: 'default' }),
  outGlossary,
);

export const maritime = makeTrack(
  { slug: 'maritime', name: 'Maritime', short: 'Maritime',
    tagline: 'Read a situation at sea and name the rule or practice that applies: who gives way, lights, depth, stability, distress calls and cargo.' },
  marPatterns,
  import.meta.glob('../data/tracks/maritime/problems/*.json', { eager: true, import: 'default' }),
  marGlossary,
);

export const ot = makeTrack(
  { slug: 'ot', name: 'Operational technology', short: 'OT',
    tagline: 'Read a plant situation and name the part of the control system involved: PLCs, SCADA, control loops, field devices, safety systems and alarms.' },
  otPatterns,
  import.meta.glob('../data/tracks/ot/problems/*.json', { eager: true, import: 'default' }),
  otGlossary,
);

export const otSecurity = makeTrack(
  { slug: 'ot-security', name: 'OT security', short: 'OT security',
    tagline: 'Read an industrial security situation and name the weakness or defence, from flat networks and open protocols to real attacks on plants.' },
  otsPatterns,
  import.meta.glob('../data/tracks/ot-security/problems/*.json', { eager: true, import: 'default' }),
  otsGlossary,
);

export const aiTools = makeTrack(
  { slug: 'ai-tools', name: 'Which AI tool when', short: 'AI tools',
    tagline: 'Read a task and pick the right AI tool or mode: plain chat, search, thinking, deep research, your files, projects, skills, connectors, artifacts or agents.' },
  aitPatterns,
  import.meta.glob('../data/tracks/ai-tools/problems/*.json', { eager: true, import: 'default' }),
  aitGlossary,
);

export const aiFluency = makeTrack(
  { slug: 'ai-fluency', name: '4D AI Fluency', short: 'AI fluency',
    tagline: 'Name the competency in a moment of working with AI, using the 4D AI Fluency Framework (Dakan & Feller): Delegation, Description, Discernment and Diligence.' },
  aifPatterns,
  import.meta.glob('../data/tracks/ai-fluency/problems/*.json', { eager: true, import: 'default' }),
  aifGlossary,
);

export const quantum = makeTrack(
  { slug: 'quantum', name: 'Quantum computing', short: 'Quantum',
    tagline: 'Read a claim or experiment and name the quantum idea behind it: superposition, entanglement, measurement, noise, and what Shor and Grover really do.' },
  qcPatterns,
  import.meta.glob('../data/tracks/quantum/problems/*.json', { eager: true, import: 'default' }),
  qcGlossary,
);

export const playerPsychology = makeTrack(
  { slug: 'player-psychology', name: 'Player psychology', short: 'Player psych',
    tagline: 'Read what players do, or what a game does to them, and name the psychology: motivation, rewards, biases, social behavior and wellbeing.' },
  ppPatterns,
  import.meta.glob('../data/tracks/player-psychology/problems/*.json', { eager: true, import: 'default' }),
  ppGlossary,
);

export const security = makeTrack(
  { slug: 'security', name: 'Security', short: 'Security',
    tagline: 'Spot the weakness or the defence: injection, XSS, CSRF, broken access control, leaked secrets and least privilege.' },
  secPatterns,
  import.meta.glob('../data/tracks/security/problems/*.json', { eager: true, import: 'default' }),
  secGlossary,
);

export const databases = makeTrack(
  { slug: 'databases', name: 'Databases and SQL', short: 'SQL',
    tagline: 'Pick the index, join or isolation level, catch N+1 queries and read the query plan.' },
  dbsPatterns,
  import.meta.glob('../data/tracks/databases/problems/*.json', { eager: true, import: 'default' }),
  dbsGlossary,
);

export const cloudDevops = makeTrack(
  { slug: 'cloud-devops', name: 'Cloud and DevOps', short: 'DevOps',
    tagline: 'Ship, scale and watch: autoscaling, blue-green and canary deploys, retries with backoff, observability and SLOs.' },
  cdoPatterns,
  import.meta.glob('../data/tracks/cloud-devops/problems/*.json', { eager: true, import: 'default' }),
  cdoGlossary,
);

export const productThinking = makeTrack(
  { slug: 'product-thinking', name: 'Product thinking', short: 'Product',
    tagline: 'Choose the metric, scope the MVP, find the real need and decide what not to build.' },
  prdPatterns,
  import.meta.glob('../data/tracks/product-thinking/problems/*.json', { eager: true, import: 'default' }),
  prdGlossary,
);

export const negotiation = makeTrack(
  { slug: 'negotiation', name: 'Negotiation and influence', short: 'Negotiation',
    tagline: 'Name the move: anchoring, BATNA, framing, trading concessions, and the influence tactics used on you.' },
  negPatterns,
  import.meta.glob('../data/tracks/negotiation/problems/*.json', { eager: true, import: 'default' }),
  negGlossary,
);

export const tracks: Track[] = [
  dsa, codeReview, pythonDsa, readPython, systemDesign, outages, frontend, backend, aiEngineering, contextEngineering, aiAgents, specDriven,
  dataScience, garch, ai901, disc, gameDesign, playerPsychology, engineeringJudgment, hardConversations, sociomateriality, debugging, firstPrinciples,
  security, databases, cloudDevops, productThinking, negotiation,
  ot, otSecurity, maritime, quantum, aiTools, aiFluency,
  dsaBasics, statsBasics, mlBasics, devWorkflowBasics, techOrgBasics,
  llmBasics, webBasics, webPageBasics, debuggingBasics, thinkingBasics, requirementsBasics, timeSeriesBasics, listeningBasics, playBasics,
];
