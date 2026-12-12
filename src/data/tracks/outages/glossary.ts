// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "canary", aliases: ["canary release"], def: "Releasing a change to a small slice of servers or users first, watching for problems before going wider." },
  { term: "staged rollout", def: "Spreading a change in steps, such as 1%, 10%, 50%, 100%, with checks between them." },
  { term: "kill switch", aliases: ["feature flag"], def: "A setting that turns a feature off quickly without a new deploy." },
  { term: "blast radius", def: "How much breaks when one thing fails or one change goes wrong." },
  { term: "postmortem", def: "A written review after an incident: what happened, why, and what will change. Usually blameless." },
  { term: "BGP", def: "Border Gateway Protocol: how networks on the internet announce which addresses they can reach." },
  { term: "DNS", def: "The internet’s phone book, turning names like example.com into addresses." },
  { term: "leap second", def: "An extra second sometimes added to UTC to keep clocks in line with Earth’s rotation." },
  { term: "retry storm", def: "Many clients retrying failed requests at once, adding load to a system that is already struggling." },
  { term: "exponential backoff", def: "Waiting longer after each failed retry, usually with random jitter, so retries do not pile up." },
  { term: "backtracking", def: "A regex engine trying alternative ways to match; some patterns make it try exponentially many." },
  { term: "ReDoS", def: "Regular expression denial of service: input crafted to make a regex take a very long time." },
  { term: "integer overflow", def: "A number growing past the largest value its type can hold, so it wraps around or errors." },
  { term: "root certificate", def: "A certificate at the top of a trust chain, built into devices and browsers." },
];
