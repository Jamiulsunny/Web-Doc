export interface ShipModel {
  id: string;
  name: string;
  role: string;
  primaryColor: string;
  accentColor: string;
  engineColor: string;
  unlockRequirement: string;
}

export const SPACESHIPS: ShipModel[] = [
  { id: 'falcon-x', name: 'Falcon X', role: 'Interceptor', primaryColor: '#38BDF8', accentColor: '#00E5FF', engineColor: '#00E5FF', unlockRequirement: 'Unlocked' },
  { id: 'nebula-pro', name: 'Nebula Pro', role: 'Striker', primaryColor: '#8B5CF6', accentColor: '#A855F7', engineColor: '#A855F7', unlockRequirement: 'Unlocked' },
  { id: 'galaxy-hunter', name: 'Galaxy Hunter', role: 'Pursuit', primaryColor: '#0EA5E9', accentColor: '#22C55E', engineColor: '#22C55E', unlockRequirement: '50 WPM' },
  { id: 'dark-phantom', name: 'Dark Phantom', role: 'Stealth', primaryColor: '#334155', accentColor: '#8B5CF6', engineColor: '#8B5CF6', unlockRequirement: '3 Wins' },
  { id: 'cosmic-dragon', name: 'Cosmic Dragon', role: 'Vanguard', primaryColor: '#F59E0B', accentColor: '#EF4444', engineColor: '#F59E0B', unlockRequirement: 'Level 5' },
  { id: 'star-voyager', name: 'Star Voyager', role: 'Explorer', primaryColor: '#E2E8F0', accentColor: '#38BDF8', engineColor: '#38BDF8', unlockRequirement: 'Level 3' },
  { id: 'quantum-racer', name: 'Quantum Racer', role: 'Hyper', primaryColor: '#06B6D4', accentColor: '#F43F5E', engineColor: '#00E5FF', unlockRequirement: '75 WPM' },
  { id: 'nova-strike', name: 'Nova Strike', role: 'Apex', primaryColor: '#A855F7', accentColor: '#FACC15', engineColor: '#A855F7', unlockRequirement: '100 WPM' },
];

export interface Lesson {
  id: string;
  level: number;
  title: string;
  subtitle: string;
  focusKeys: string[];
  text: string;
  xpReward: number;
}

export const ACADEMY_LESSONS: Lesson[] = [
  { id: 'lvl-1', level: 1, title: 'SPACE ACADEMY', subtitle: 'Home Row Keys', focusKeys: ['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'], text: 'asdf jkl; asdf jkl; fjdk slal djsk fjal asdf jkl;', xpReward: 50 },
  { id: 'lvl-2', level: 2, title: 'FIRST FLIGHT', subtitle: 'Home Row Drills', focusKeys: ['A', 'S', 'D', 'F', 'J', 'K', 'L'], text: 'lad sad fad dad ask flask fall saladlass dashboard', xpReward: 60 },
  { id: 'lvl-3', level: 3, title: 'GALAXY EXPLORER', subtitle: 'Top Row Keys', focusKeys: ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'], text: 'orbit star warp power rocket thruster pilot query tower', xpReward: 70 },
  { id: 'lvl-4', level: 4, title: 'DEEP SPACE', subtitle: 'Bottom Row Keys', focusKeys: ['Z', 'X', 'C', 'V', 'B', 'N', 'M'], text: 'cosmic void beacon nexus vector nebula zoom cabin', xpReward: 80 },
  { id: 'lvl-5', level: 5, title: 'STAR MISSION', subtitle: 'Capitals & Punctuation', focusKeys: ['Shift', '.', ','], text: 'Launch sequence active. Pilot ready, thruster online.', xpReward: 90 },
  { id: 'lvl-6', level: 6, title: 'ASTEROID ZONE', subtitle: 'Numbers & Symbols', focusKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], text: 'Sector 42: speed 100%, shields 85%, energy 99%.', xpReward: 100 },
  { id: 'lvl-7', level: 7, title: 'SPEED TRAINING', subtitle: 'Common Sentences', focusKeys: ['All'], text: 'Race through the nebula at light speed with sharp accuracy and steady rhythm.', xpReward: 120 },
  { id: 'lvl-8', level: 8, title: 'FINAL TRAINING', subtitle: 'Graduation Exam', focusKeys: ['All'], text: 'Every galactic legend began with a single accurate keystroke on the home row.', xpReward: 150 },
];

export const PRACTICE_TEXTS = {
  sentence: "Across the silent expanse of the nebula circuit, starship pilots calibrate their plasma thrusters and align their trajectory toward the distant pulsar gate.",
  paragraph: "Deep space racing demands focus, precision, and rhythm. As your fingers glide across the keyboard, each accurate keystroke fires plasma into the hyperdrive core. Avoid errors to keep your velocity steady past asteroid fields and glowing energy gates.",
  words: "orbit starlight galaxy nebula photon vector thruster comet quantum plasma eclipse horizon station beacon rocket velocity laser drift pulsar",
};
