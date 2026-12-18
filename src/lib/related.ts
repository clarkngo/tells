// What to suggest after a low score. Each track lists easier tracks that already
// exist (best first), and a "basics" track that doesn't exist yet. When there's
// no easier track, the basics track goes on the learner's wishlist so it can be
// built later. `slug` is the slug the new track should use, so the wish shows as
// built once a track with that slug ships.

export interface Basics {
  slug: string;
  title: string;
  about: string;
}

export interface Related {
  easier: string[];
  basics: Basics;
}

export const related: Record<string, Related> = {
  dsa: {
    easier: [],
    basics: { slug: 'dsa-basics', title: 'Data structures basics', about: 'arrays, hash maps, stacks, queues, trees and Big-O in plain words' },
  },
  'code-review': {
    easier: ['dsa'],
    basics: { slug: 'dsa-basics', title: 'Data structures basics', about: 'arrays, hash maps, stacks, queues, trees and Big-O in plain words' },
  },
  'system-design': {
    easier: ['backend'],
    basics: { slug: 'web-basics', title: 'How the web works', about: 'clients, servers, DNS, HTTP, databases and caches before scaling them' },
  },
  frontend: {
    easier: [],
    basics: { slug: 'web-page-basics', title: 'HTML, CSS and JavaScript basics', about: 'the DOM, layout, events and what the browser does with a page' },
  },
  backend: {
    easier: [],
    basics: { slug: 'web-basics', title: 'How the web works', about: 'clients, servers, DNS, HTTP, databases and caches before scaling them' },
  },
  'ai-engineering': {
    easier: ['ai-901'],
    basics: { slug: 'llm-basics', title: 'How LLMs work', about: 'tokens, context windows, temperature, embeddings and why models hallucinate' },
  },
  'context-engineering': {
    easier: ['ai-engineering'],
    basics: { slug: 'llm-basics', title: 'How LLMs work', about: 'tokens, context windows, temperature, embeddings and why models hallucinate' },
  },
  'ai-agents': {
    easier: ['context-engineering', 'ai-engineering'],
    basics: { slug: 'llm-basics', title: 'How LLMs work', about: 'tokens, context windows, temperature, embeddings and why models hallucinate' },
  },
  'spec-driven': {
    easier: [],
    basics: { slug: 'requirements-basics', title: 'Requirements basics', about: 'user stories, acceptance criteria, edge cases and done-ness' },
  },
  'data-science': {
    easier: [],
    basics: { slug: 'stats-basics', title: 'Statistics basics', about: 'mean and median, spread, distributions, correlation and sampling' },
  },
  garch: {
    easier: ['data-science'],
    basics: { slug: 'time-series-basics', title: 'Time series basics', about: 'returns, trend, seasonality, autocorrelation and stationarity' },
  },
  'ai-901': {
    easier: [],
    basics: { slug: 'ml-basics', title: 'Machine learning basics', about: 'features and labels, training versus inference, and classification versus regression' },
  },
  disc: {
    easier: [],
    basics: { slug: 'listening-basics', title: 'Listening basics', about: 'reflecting, asking open questions and reading what someone needs' },
  },
  'game-design': {
    easier: [],
    basics: { slug: 'play-basics', title: 'Game design basics', about: 'goals, rules, feedback, loops and player choice' },
  },
  'player-psychology': {
    easier: [],
    basics: { slug: 'play-basics', title: 'Game design basics', about: 'goals, rules, feedback, loops and player choice' },
  },
  'engineering-judgment': {
    easier: [],
    basics: { slug: 'dev-workflow-basics', title: 'Developer workflow basics', about: 'git, pull requests, code review, tests and asking for help well' },
  },
  sociomateriality: {
    easier: [],
    basics: { slug: 'tech-org-basics', title: 'Technology and organizations basics', about: 'how tools, routines and people shape each other at work, in plain words' },
  },
  debugging: {
    easier: ['backend'],
    basics: { slug: 'debugging-basics', title: 'Debugging basics', about: 'reading errors and logs, reproducing a bug and narrowing it down' },
  },
  'first-principles': {
    easier: [],
    basics: { slug: 'thinking-basics', title: 'Clear thinking basics', about: 'assumptions, cause and effect, and breaking a problem into parts' },
  },
  security: {
    easier: ['backend'],
    basics: { slug: 'security-basics', title: 'Security basics', about: 'passwords, HTTPS, permissions and the most common attacks in plain words' },
  },
  databases: {
    easier: ['backend'],
    basics: { slug: 'sql-basics', title: 'SQL basics', about: 'tables, SELECT and WHERE, keys and joins in plain words' },
  },
  'cloud-devops': {
    easier: ['dev-workflow-basics', 'web-basics'],
    basics: { slug: 'cloud-basics', title: 'Cloud basics', about: 'servers, containers, deploys and monitoring in plain words' },
  },
  'product-thinking': {
    easier: ['requirements-basics'],
    basics: { slug: 'product-basics', title: 'Product basics', about: 'users, problems, metrics and small experiments in plain words' },
  },
  negotiation: {
    easier: ['listening-basics', 'hard-conversations'],
    basics: { slug: 'negotiation-basics', title: 'Negotiation basics', about: 'asking for what you want, knowing your limits and finding a fair deal' },
  },
  'python-dsa': {
    easier: ['dsa-basics'],
    basics: { slug: 'python-basics', title: 'Python basics', about: 'lists, dicts, loops, functions and reading short programs in plain words' },
  },
  'read-python': {
    easier: ['python-dsa', 'dsa-basics'],
    basics: { slug: 'python-basics', title: 'Python basics', about: 'lists, dicts, loops, functions and reading short programs in plain words' },
  },
  outages: {
    easier: ['system-design', 'web-basics'],
    basics: { slug: 'web-basics', title: 'How the web works', about: 'clients, servers, DNS, HTTP, databases and caches before scaling them' },
  },
  maritime: {
    easier: [],
    basics: { slug: 'maritime-basics', title: 'Ships and the sea basics', about: 'parts of a ship, port and starboard, charts, tides and who does what on board' },
  },
  ot: {
    easier: [],
    basics: { slug: 'ot-basics', title: 'How factories are controlled', about: 'sensors, valves, motors and the controllers that run them, in plain words' },
  },
  'ot-security': {
    easier: ['ot', 'security'],
    basics: { slug: 'security-basics', title: 'Security basics', about: 'passwords, HTTPS, permissions and the most common attacks in plain words' },
  },
  'ai-fluency': {
    easier: ['ai-tools', 'llm-basics'],
    basics: { slug: 'llm-basics', title: 'How LLMs work', about: 'tokens, context windows, temperature, embeddings and why models hallucinate' },
  },
  'ai-tools': {
    easier: ['llm-basics'],
    basics: { slug: 'llm-basics', title: 'How LLMs work', about: 'tokens, context windows, temperature, embeddings and why models hallucinate' },
  },
  quantum: {
    easier: [],
    basics: { slug: 'quantum-basics', title: 'Quantum basics', about: 'bits vs qubits, probability, vectors and the few bits of maths quantum computing uses' },
  },
};

/** A round below this share of clean right answers counts as a low score. */
export const LOW_SCORE = 0.6;
