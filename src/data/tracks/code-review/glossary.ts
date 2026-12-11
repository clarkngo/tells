// Code review vocabulary used in the questions.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: 'Big-O', aliases: ['big O'], def: 'How the work grows as the input grows, ignoring constant factors. O(n) doubles when n doubles; O(n²) quadruples.' },
  { term: 'amortized', def: 'Averaged over all the steps. One step can be slow if the total stays small, like a stack where each item is pushed and popped once.' },
  { term: 'memoization', aliases: ['memoize', 'memo'], def: 'Saving the result of a function call so the same call later is answered from memory.' },
  { term: 'visited set', aliases: ['visited'], def: 'The set of nodes or cells a search has already reached, so it never processes them twice.' },
  { term: 'base case', aliases: ['base cases'], def: 'The smallest input a recursion or DP table answers directly, without recursing.' },
  { term: 'call stack', aliases: ['recursion depth'], def: 'Memory used by function calls waiting to return. Deep recursion uses O(depth) space and can overflow.' },
  { term: 'in place', aliases: ['in-place'], def: 'Changing the existing data instead of making a copy.' },
  { term: 'deque', def: 'A double-ended queue: adding or removing at either end is O(1), unlike list.pop(0), which is O(n).' },
  { term: 'heap', aliases: ['heapq', 'min-heap'], def: 'A structure that gives the smallest item in O(1) and adds or removes items in O(log n).' },
  { term: 'invariant', def: 'Something that stays true at every step of a loop, like “everything left of lo is smaller than the target”.' },
  { term: 'sorted', def: 'In order. Sorting n items costs O(n log n).' },
  { term: 'LGTM', def: '“Looks good to me”: a reviewer approving the change.' },
  { term: 'nitpick', aliases: ['nit'], def: 'A small style comment that does not block merging.' },
  { term: 'sentinel', def: 'A special starting or boundary value, such as float(\'inf\'), chosen so it can never win by mistake.' },
];
