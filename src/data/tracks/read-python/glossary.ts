// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "chunk", def: "A few lines that do one job together. Experienced readers see chunks, not single lines." },
  { term: "idiom", def: "A common way of writing something that readers recognise at a glance, like d.get(x, 0) + 1." },
  { term: "defaultdict", def: "A dict that creates a default value (like an empty list) the first time a key is used." },
  { term: "Counter", def: "collections.Counter: a dict subclass that counts items." },
  { term: "deque", def: "collections.deque: a queue with fast popleft and append." },
  { term: "lru_cache", aliases: ["cache"], def: "functools decorator that remembers a function’s results for each argument." },
  { term: "setdefault", def: "dict.setdefault(k, v): return d[k], inserting v first if k is missing." },
  { term: "heapq", def: "Python’s min-heap module: heappush and heappop." },
  { term: "slice", def: "s[i:j] or path[:]: a new copy of part (or all) of a sequence." },
  { term: "sentinel", def: "A placeholder value like float('inf') or -1 that means \"nothing found yet\"." },
];
