// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "heapq", def: "Python’s built-in min-heap module: heappush and heappop keep the smallest item first." },
  { term: "deque", def: "collections.deque: a double-ended queue with fast appends and pops at both ends, used for BFS." },
  { term: "setdefault", def: "dict.setdefault(key, default) returns the value for key, inserting default first if the key is missing." },
  { term: "enumerate", def: "Loops over a list giving (index, value) pairs." },
  { term: "float('inf')", aliases: ["infinity"], def: "A value larger than any number, used as a starting \"worst\" value." },
  { term: "slice", def: "nums[i:j] makes a new list of items from i up to, not including, j." },
  { term: "set", def: "An unordered collection with fast membership checks, used for \"seen\" tracking." },
  { term: "recursion", def: "A function calling itself on a smaller part of the problem." },
  { term: "bit shift", aliases: [">>"], def: "x >> b moves the bits of x right by b places; (x >> b) & 1 reads bit b." },
];
