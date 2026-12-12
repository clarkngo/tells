import type { Pattern } from '../../../lib/types';

// Quantum computing: read a claim or experiment and name the quantum idea behind it.
export const patterns: Pattern[] = [
  { slug: "superposition", name: "Superposition", hue: 200, live: true,
    blurb: "A qubit holds amplitudes for 0 and 1 at once. n qubits hold 2^n amplitudes, but that is not the same as 2^n answers you can read.",
    signals: ["both 0 and 1", "Hadamard gate", "amplitudes"] },
  { slug: "qubit-entanglement", name: "Entanglement", hue: 240, live: true,
    blurb: "Qubits whose results are correlated beyond anything classical. It enables protocols, but it cannot send messages faster than light.",
    signals: ["Bell pair", "measuring one tells you the other", "CNOT"] },
  { slug: "measurement", name: "Measurement", hue: 280, live: true,
    blurb: "Reading a qubit gives one classical bit at random, with probability from its amplitudes, and destroys the superposition.",
    signals: ["collapse", "run it 1,000 times", "probabilities"] },
  { slug: "interference", name: "Interference", hue: 320, live: true,
    blurb: "Amplitudes can cancel or add up. Quantum algorithms arrange for wrong answers to cancel and right ones to grow.",
    signals: ["amplitudes cancel", "phase", "constructive"] },
  { slug: "decoherence", name: "Noise and decoherence", hue: 0, live: true,
    blurb: "Qubits leak their state into the environment within microseconds to milliseconds, so deep circuits drown in errors.",
    signals: ["coherence time", "gate error rate", "colder than space"] },
  { slug: "error-correction", name: "Quantum error correction", hue: 40, live: true,
    blurb: "Spread one logical qubit across many physical ones so errors can be detected and fixed without measuring the data.",
    signals: ["logical qubit", "surface code", "below threshold"] },
  { slug: "shor-crypto", name: "Shor's algorithm and cryptography", hue: 80, live: true,
    blurb: "A large fault-tolerant quantum computer could factor and take discrete logs fast, breaking RSA and elliptic-curve crypto. Move to post-quantum algorithms.",
    signals: ["RSA", "harvest now, decrypt later", "post-quantum"] },
  { slug: "grover-search", name: "Grover's search", hue: 130, live: true,
    blurb: "Unstructured search in about √N steps instead of N: a quadratic speedup, not an exponential one.",
    signals: ["unstructured search", "square root", "double the key length"] },
];
