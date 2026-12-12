// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "COLREGs", aliases: ["collision regulations"], def: "The international rules for preventing collisions at sea: who gives way, lights, shapes and sound signals." },
  { term: "stand-on vessel", def: "The ship that keeps its course and speed while the other one keeps clear." },
  { term: "give-way vessel", def: "The ship that must take early, clear action to keep out of the way." },
  { term: "abaft the beam", def: "Further aft than a line straight out sideways from the middle of the ship." },
  { term: "draft", aliases: ["draught"], def: "How deep the bottom of the hull sits below the waterline." },
  { term: "squat", def: "The extra sinking of a moving ship in shallow water; it grows quickly with speed." },
  { term: "chart datum", def: "The low-water level that depths on a chart are measured from. Add the height of tide to get real depth." },
  { term: "GM", aliases: ["metacentric height"], def: "The distance between the centre of gravity and the metacentre. Positive GM means the ship rights itself." },
  { term: "free surface effect", def: "Liquid sloshing in a part-full tank, which reduces stability as if the weight were higher." },
  { term: "Plimsoll line", aliases: ["load line"], def: "Marks on the hull showing how deep the ship may legally be loaded." },
  { term: "ECDIS", def: "The electronic chart system used for planning and watching a ship’s route." },
  { term: "GMDSS", def: "The Global Maritime Distress and Safety System: the radio equipment and procedures for distress and safety calls." },
  { term: "DSC", aliases: ["digital selective calling"], def: "A digital radio alert that sends the ship’s ID and position with one button; VHF channel 70." },
  { term: "EPIRB", def: "A beacon that sends a distress alert with position to rescue centres by satellite." },
  { term: "SART", def: "A transponder that shows up as a line of dots on nearby radar screens to guide rescuers." },
  { term: "MARPOL", def: "The international convention on pollution from ships: oil, chemicals, sewage, garbage and air emissions." },
  { term: "bill of lading", def: "The carrier’s receipt for cargo, evidence of the shipping contract and a document of title." },
  { term: "VGM", aliases: ["verified gross mass"], def: "The weighed total mass of a packed container, required before it is loaded." },
  { term: "IMDG Code", def: "The international code for carrying dangerous goods by sea." },
  { term: "TSS", aliases: ["traffic separation scheme"], def: "Sea lanes that split traffic going opposite ways in busy waters." },
];
