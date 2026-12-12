import type { Pattern } from '../../../lib/types';

// Maritime: read a situation at sea and name the rule or practice that applies.
export const patterns: Pattern[] = [
  { slug: "give-way", name: "Who gives way", hue: 0, live: true,
    blurb: "The collision rules decide which ship keeps clear: overtaking, head-on, crossing, and who ranks above a power-driven ship.",
    signals: ["other ship on your starboard side", "coming up from astern", "keep course and speed"] },
  { slug: "lights-shapes", name: "Lights, shapes and sounds", hue: 45, live: true,
    blurb: "A ship's lights at night, black shapes by day and horn blasts tell you what it is and what it is doing.",
    signals: ["two red lights in a vertical line", "black ball", "short blasts"] },
  { slug: "under-keel", name: "Under-keel clearance", hue: 90, live: true,
    blurb: "Water under the hull: charted depth plus tide, minus draft, minus squat and allowances for fresh water and heel.",
    signals: ["shallow channel", "squat", "height of tide"] },
  { slug: "ship-stability", name: "Stability and loading", hue: 135, live: true,
    blurb: "How weight placement, slack tanks and load lines decide whether a ship rights itself or capsizes.",
    signals: ["GM", "slack tanks", "weight added high up"] },
  { slug: "passage-plan", name: "Passage planning", hue: 180, live: true,
    blurb: "Plan the voyage berth to berth, then monitor it: no-go areas, traffic schemes, cross-checking the position.",
    signals: ["berth to berth", "no-go area", "cross-check GPS"] },
  { slug: "distress-comms", name: "Distress and safety calls", hue: 225, live: true,
    blurb: "GMDSS: Mayday, Pan-Pan and Sécurité, DSC alerts, EPIRBs and SARTs, and the right channel for each.",
    signals: ["Mayday", "channel 16", "EPIRB"] },
  { slug: "pollution-rules", name: "Pollution and discharge rules", hue: 270, live: true,
    blurb: "MARPOL and the ballast water rules: what may go over the side, where, and what must be logged.",
    signals: ["oily bilge water", "sulphur limit", "ballast water"] },
  { slug: "cargo-papers", name: "Cargo and paperwork", hue: 315, live: true,
    blurb: "Bills of lading, verified container weights, dangerous goods declarations and how cargo is secured.",
    signals: ["bill of lading", "verified gross mass", "dangerous goods"] },
];
