// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "air gap", def: "Physical separation of a network from all others. In practice, data still crosses by USB, laptops and hidden links." },
  { term: "Purdue model", def: "A reference layout of industrial networks in levels, from field devices (0) up to enterprise IT (4–5)." },
  { term: "IEC 62443", def: "The main international standard family for industrial control system security, built on zones and conduits." },
  { term: "zone", def: "A group of assets with the same security needs." },
  { term: "conduit", def: "The controlled communication path between two zones." },
  { term: "DMZ", aliases: ["industrial DMZ"], def: "A buffer network between IT and OT where shared services sit, so neither side talks to the other directly." },
  { term: "data diode", def: "A device that lets data flow in only one direction, enforced in hardware." },
  { term: "jump host", def: "A hardened server that remote users must log into first, where access is checked and recorded." },
  { term: "compensating control", def: "A different protection used when the normal one, such as a patch, is not possible." },
  { term: "Stuxnet", def: "Malware discovered in 2010 that sabotaged uranium centrifuges by reprogramming PLCs, spread partly by USB." },
  { term: "Triton", aliases: ["TRISIS"], def: "Malware found in 2017 that targeted Schneider Electric Triconex safety controllers at a petrochemical plant." },
  { term: "ransomware", def: "Malware that encrypts systems and demands payment to restore them." },
  { term: "passive monitoring", def: "Learning about devices by listening to network traffic, without sending anything to them." },
];
