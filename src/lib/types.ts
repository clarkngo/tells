export interface Pattern {
  slug: string;
  name: string;
  hue: number;
  blurb: string;
  signals: string[];
  live: boolean;
}

export interface Problem {
  id: string;
  prompt: string;
  tells: string[];
  constraints?: string;
  answer: string;
  decoys: string[];
  why: string;
  trap: string;
  difficulty: 1 | 2 | 3;
  leetcode?: string;
  /** Code review questions: what kind of review question this is (shown as its header). */
  kind?: ProblemKind;
  /** The code to read: one block, or two side by side for 'better'. */
  code?: CodeBlock[];
  /** Question-specific text for each choice, keyed by pattern slug. */
  labels?: Record<string, string>;
  /** The DSA pattern the code uses, linked from the reveal. */
  uses?: string;
}

export type ProblemKind = 'bug' | 'complexity' | 'better' | 'comment' | 'pattern' | 'chunk';

export interface CodeBlock {
  label?: string;
  src: string;
  /** 1-based lines to highlight on the reveal. */
  mark?: number[];
  /** 1-based lines to highlight before answering (the chunk being asked about); other lines are dimmed. */
  focus?: number[];
}

// A glossary entry: tapping the term (or an alias) in a prompt shows the definition.
export interface Term {
  term: string;
  aliases?: string[];
  def: string;
}

export interface Track {
  slug: string;
  name: string;
  short: string; // nav label
  tagline: string;
  patterns: Pattern[];
  problems: Problem[];
  glossary: Term[];
}
