import type { Pattern } from '../../../lib/types';

// OT security: read a plant security situation and name the weakness or defence.
export const patterns: Pattern[] = [
  { slug: "ot-segmentation", name: "Zones and conduits", hue: 0, live: true,
    blurb: "Split the plant into zones by trust and control the paths (conduits) between them, with an industrial DMZ between IT and OT.",
    signals: ["flat network", "industrial DMZ", "Purdue levels"] },
  { slug: "no-auth-protocol", name: "Protocols with no authentication", hue: 45, live: true,
    blurb: "Many industrial protocols accept any well-formed command from anyone who can reach the device.",
    signals: ["any device on the network can write", "Modbus write", "no login"] },
  { slug: "remote-access", name: "Unsafe remote access", hue: 90, live: true,
    blurb: "Vendor VPNs left open, remote desktop tools on HMIs and shared passwords give attackers a direct path into control.",
    signals: ["remote desktop on the HMI", "always-on vendor VPN", "shared password"] },
  { slug: "patch-uptime", name: "Patching under uptime limits", hue: 135, live: true,
    blurb: "Plants cannot just reboot. Patch in planned outages, after vendor approval, and use compensating controls meanwhile.",
    signals: ["cannot reboot", "vendor must approve", "compensating control"] },
  { slug: "ot-asset-inventory", name: "Know your assets", hue: 180, live: true,
    blurb: "You cannot defend devices you do not know about. Build the inventory passively, because active scans can crash old controllers.",
    signals: ["unknown device", "passive monitoring", "scan crashed a PLC"] },
  { slug: "removable-media", name: "Removable media and the air gap", hue: 225, live: true,
    blurb: "USB sticks and engineering laptops carry malware across \"air gaps\". Scan, control and log what crosses.",
    signals: ["USB stick", "air-gapped", "contractor laptop"] },
  { slug: "sis-attack", name: "Attacks on safety systems", hue: 270, live: true,
    blurb: "Attackers who reach the safety system can stop it protecting people. Keep SIS separate and its program locked.",
    signals: ["safety controller", "key switch in program mode", "Triton"] },
  { slug: "it-spillover", name: "IT incident hits OT", hue: 315, live: true,
    blurb: "Ransomware on the business network forces the plant to stop, either by spreading or because operations depend on IT.",
    signals: ["ransomware on the office network", "shut down as a precaution", "billing system"] },
];
