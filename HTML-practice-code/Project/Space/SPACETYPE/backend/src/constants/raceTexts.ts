export const RACE_TEXTS: string[] = [
  "Across the silent expanse of the nebula circuit, starship pilots calibrate their plasma thrusters and align their trajectory toward the distant pulsar gate.",
  "Precision and velocity define every galactic champion. Each keystroke channels energy into the hyperdrive core, propelling your vessel past asteroid fields.",
  "Deep space navigation demands unwavering focus. As orbital stations drift beneath your wings, maintain steady rhythm to shatter the cosmic speed barrier.",
  "Through the rings of the outer rim, telemetry lights flicker in neon cyan while rival interceptors surge forward across the luminous quantum highway."
];

export const TRACKS = [
  { id: 'nebula-circuit', name: 'Nebula Circuit', difficulty: 'Standard' },
  { id: 'asteroid-highway', name: 'Asteroid Highway', difficulty: 'Challenging' },
  { id: 'galactic-ring', name: 'Galactic Ring', difficulty: 'Pro' },
  { id: 'cosmic-station', name: 'Cosmic Station', difficulty: 'Standard' },
  { id: 'dark-matter-track', name: 'Dark Matter Track', difficulty: 'Extreme' }
] as const;

export const ALLOWED_CAPACITIES = [4, 5, 6, 8] as const;
