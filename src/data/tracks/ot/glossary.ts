// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "OT", aliases: ["operational technology"], def: "Hardware and software that monitors and controls physical equipment: pumps, valves, turbines, production lines." },
  { term: "PLC", aliases: ["programmable logic controller"], def: "A rugged industrial computer that runs control logic in a fast, repeating scan." },
  { term: "scan cycle", def: "One pass of a PLC: read all inputs, run the program, write all outputs." },
  { term: "ladder logic", def: "A PLC programming language drawn like electrical relay diagrams." },
  { term: "SCADA", def: "Supervisory control and data acquisition: software that watches and commands a process, often across many sites." },
  { term: "HMI", aliases: ["human-machine interface"], def: "The operator screen for a machine or process." },
  { term: "RTU", aliases: ["remote terminal unit"], def: "A field device at a remote site that collects data and executes commands for SCADA." },
  { term: "setpoint", def: "The target value a control loop tries to hold, such as 80 °C or 3 bar." },
  { term: "process variable", aliases: ["PV"], def: "The measured value a control loop compares against the setpoint." },
  { term: "PID", def: "Proportional-integral-derivative: the most common control algorithm, reacting to the error now, its build-up and its trend." },
  { term: "4–20 mA", aliases: ["4-20 mA"], def: "A standard analogue signal: 4 mA is the bottom of the range, 20 mA the top, and 0 mA means a broken wire." },
  { term: "SIS", aliases: ["safety instrumented system"], def: "An independent system that takes the process to a safe state when it goes outside safe limits." },
  { term: "SIL", def: "Safety integrity level: how much risk reduction a safety function must provide, from SIL 1 to SIL 4." },
  { term: "Modbus", def: "A simple, old and widely used industrial protocol that reads and writes numbered registers and coils." },
  { term: "OPC UA", def: "A modern industrial protocol with a data model and built-in security options." },
  { term: "historian", def: "A database built to store process values over time." },
  { term: "tag", def: "A named data point in a control system, such as a tank level or valve position." },
  { term: "deadband", def: "A band of change too small to act on or record." },
];
