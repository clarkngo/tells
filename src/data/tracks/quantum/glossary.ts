// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "qubit", def: "The basic unit of quantum information: a two-level system with amplitudes for 0 and 1." },
  { term: "amplitude", def: "A complex number attached to each possible outcome. Its squared size is the probability of seeing that outcome." },
  { term: "Hadamard gate", aliases: ["H gate"], def: "A gate that turns |0⟩ into an equal superposition of 0 and 1 (and back again)." },
  { term: "CNOT", def: "A two-qubit gate that flips the target qubit when the control qubit is 1. Used to entangle qubits." },
  { term: "Bell pair", aliases: ["Bell state"], def: "Two maximally entangled qubits, such as (|00⟩ + |11⟩)/√2." },
  { term: "no-cloning theorem", def: "It is impossible to make an exact copy of an unknown quantum state." },
  { term: "coherence time", aliases: ["T1", "T2"], def: "How long a qubit keeps its quantum state before noise spoils it." },
  { term: "logical qubit", def: "An error-corrected qubit built from many physical qubits." },
  { term: "physical qubit", def: "One actual piece of hardware holding a qubit, with its own error rate." },
  { term: "surface code", def: "A leading error-correcting code that arranges physical qubits on a 2D grid." },
  { term: "NISQ", def: "Noisy intermediate-scale quantum: today’s machines, with tens to hundreds of noisy qubits and no full error correction." },
  { term: "post-quantum cryptography", aliases: ["PQC"], def: "Classical algorithms believed to resist quantum attacks, such as the NIST standards ML-KEM and ML-DSA." },
  { term: "quantum advantage", def: "A task a quantum computer does that is out of practical reach for classical computers." },
  { term: "oracle", def: "A black-box step in an algorithm that marks the answers being searched for." },
];
