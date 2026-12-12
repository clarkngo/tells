import type { Pattern } from '../../../lib/types';

// Operational technology: read a plant situation and name the part of the control system involved.
export const patterns: Pattern[] = [
  { slug: "plc-logic", name: "PLC logic", hue: 10, live: true,
    blurb: "A PLC reads its inputs, runs its program and writes its outputs in a fast, repeating scan. Ladder logic and interlocks live here.",
    signals: ["scan cycle", "ladder logic", "input turns on, output follows"] },
  { slug: "scada-hmi", name: "SCADA and HMI", hue: 55, live: true,
    blurb: "The supervisory layer: operator screens, remote sites, commands and an overview of the whole process.",
    signals: ["operator screen", "remote pump stations", "supervisory control"] },
  { slug: "control-loop", name: "Feedback control loop", hue: 100, live: true,
    blurb: "Measure, compare with the setpoint, adjust the output. PID tuning decides whether it settles, lags or oscillates.",
    signals: ["setpoint", "overshoots and oscillates", "PID"] },
  { slug: "field-devices", name: "Sensors and actuators", hue: 145, live: true,
    blurb: "Transmitters, valves, motors and the 4–20 mA signals between them. Calibration and wiring faults live here.",
    signals: ["4–20 mA", "transmitter", "valve positioner"] },
  { slug: "safety-system", name: "Safety instrumented system", hue: 190, live: true,
    blurb: "An independent system that trips the process to a safe state when limits are crossed, separate from normal control.",
    signals: ["trip", "independent of the control system", "safe state"] },
  { slug: "field-protocols", name: "Industrial protocols", hue: 235, live: true,
    blurb: "Modbus, DNP3, OPC UA, PROFINET: how controllers, devices and servers talk, poll and map data.",
    signals: ["registers", "polling", "OPC UA"] },
  { slug: "historian", name: "Historian and process data", hue: 280, live: true,
    blurb: "Time-series storage of every tag, for trends, reports and investigations. Sampling and compression decide what you keep.",
    signals: ["trend", "tag values over time", "compression deadband"] },
  { slug: "alarm-management", name: "Alarm management", hue: 325, live: true,
    blurb: "Alarms must be few, meaningful and prioritised. Floods and nuisance alarms bury the one that matters.",
    signals: ["alarm flood", "nuisance alarm", "priority"] },
];
