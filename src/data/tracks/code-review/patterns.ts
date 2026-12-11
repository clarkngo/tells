import type { Pattern } from '../../../lib/types';

// Code review: read a solution to a coding problem and judge it the way a
// senior reviewer would. Each pattern is a named review finding, so mastery,
// review and mix-ups build up per finding. Questions link to the DSA pattern
// their code uses.
export const patterns: Pattern[] = [
  // Bugs
  { slug: 'off-by-one', name: 'Off by one', hue: 0, live: true,
    blurb: 'A bound, index or range is one too far or one too short, so an edge value is missed or overrun.',
    signals: ['len(nums) - 1', 'range(n) vs range(n + 1)', '< vs <=', 'last element skipped'] },
  { slug: 'stuck-loop', name: 'Pointer never moves', hue: 20, live: true,
    blurb: 'A pointer, window edge or counter that should move on some path doesn’t, so the loop spins forever or keeps working on the wrong range.',
    signals: ['window never shrinks', 'lo = mid', 'while without a step', 'same state again'] },
  { slug: 'missing-visited', name: 'Missing visited mark', hue: 40, live: true,
    blurb: 'A graph or grid search never records where it has been, so it revisits nodes, blows up or loops forever.',
    signals: ['seen never added to', 'cycles', 'queue keeps growing', 'grid search'] },
  { slug: 'wrong-base-case', name: 'Wrong base case', hue: 60, live: true,
    blurb: 'The smallest case of a recursion or DP table returns the wrong value or is missing, and every answer built on it is wrong.',
    signals: ['dp[0]', 'if n == 0', 'empty input', 'ways vs cost'] },
  { slug: 'mutates-input', name: 'Mutates the input', hue: 80, live: true,
    blurb: 'The function changes the caller’s list or object, or shares one mutable list between results, so data changes behind someone’s back.',
    signals: ['.sort() on the argument', 'path appended without a copy', 'default list argument', 'caller’s data changed'] },
  { slug: 'bad-starting-value', name: 'Bad starting value', hue: 100, live: true,
    blurb: 'A running answer starts at a value that can win by mistake, such as best = 0 when every value may be negative.',
    signals: ['best = 0', 'min starts at 0', 'all negative', 'initial value'] },

  // Complexity
  { slug: 'hidden-quadratic', name: 'Hidden quadratic', hue: 140, live: true,
    blurb: 'A step that looks constant is really linear inside a loop: in on a list, pop(0), slicing, or string +=.',
    signals: ['x in some_list', 'pop(0)', 'slicing in a loop', 'string +='] },
  { slug: 'exponential-blowup', name: 'Exponential blowup', hue: 160, live: true,
    blurb: 'Recursion branches into overlapping subproblems with no memory, so the work doubles with each step.',
    signals: ['two recursive calls', 'no memo', 'same arguments again', 'slow past n = 30'] },
  { slug: 'sort-cost', name: 'Sort or heap cost', hue: 180, live: true,
    blurb: 'The cost is O(n log n) because of a sort or n heap operations, even though the rest is one pass.',
    signals: ['sorted(...)', 'heappush n times', 'n log n', 'one pass after sorting'] },
  { slug: 'linear-really', name: 'Linear after all', hue: 200, live: true,
    blurb: 'Nested loops that are still O(n) overall, because each item enters and leaves at most once (amortized).',
    signals: ['inner while', 'each index moves forward only', 'pushed and popped once', 'amortized'] },
  { slug: 'hidden-space', name: 'Hidden space cost', hue: 220, live: true,
    blurb: 'Extra memory that is easy to miss: recursion depth on the call stack, copies made by slicing, or a full table that could be two rows.',
    signals: ['recursion depth', 'slice copies', 'whole table kept', 'call stack'] },

  // Judgment
  { slug: 'right-structure', name: 'Use the right structure', hue: 250, live: true,
    blurb: 'A different data structure (set, dict, heap or deque) makes the slow step fast without changing the idea.',
    signals: ['set for lookups', 'deque for the queue', 'heap for the smallest', 'dict for counts'] },
  { slug: 'reuse-subproblems', name: 'Reuse subproblems', hue: 270, live: true,
    blurb: 'Store answers to repeated subproblems in a memo or table so each one is computed once.',
    signals: ['memo', 'lru_cache', 'bottom-up table', 'same call twice'] },
  { slug: 'stop-early', name: 'Stop early', hue: 290, live: true,
    blurb: 'Return as soon as the answer is known, or prune branches that cannot win, instead of finishing all the work.',
    signals: ['return as soon as found', 'break', 'prune', 'sorted so later ones are bigger'] },
  { slug: 'clearer-wins', name: 'Clearer wins', hue: 310, live: true,
    blurb: 'When cost is the same, the version that is easier to read and harder to get wrong is better.',
    signals: ['same complexity', 'fewer special cases', 'standard library', 'one obvious way'] },
  { slug: 'approve-it', name: 'Approve it', hue: 330, live: true,
    blurb: 'Nothing is blocking: the code is correct and fast enough. Approve rather than invent problems or bikeshed names.',
    signals: ['correct and efficient', 'nitpick', 'style only', 'LGTM'] },
];
