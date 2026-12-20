import { create } from 'zustand';

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  level: number;
  xp: number;
  credits: number;
  rank: string;
  favoriteShip: string;
  unlockedShips: string[];
  totalRaces: number;
  totalWins: number;
  bestWpm: number;
  bestAccuracy: number;
  completedLessons: string[];
  achievements: string[];
}

interface GameStoreState {
  token: string | null;
  user: UserProfile | null;
  selectedShipId: string;
  engineColor: string;
  graphicsQuality: 'low' | 'medium' | 'high';
  soundEnabled: boolean;
  masterVolume: number;
  setAuth: (token: string, user: UserProfile) => void;
  logout: () => void;
  setSelectedShip: (shipId: string) => void;
  setEngineColor: (color: string) => void;
  setGraphicsQuality: (q: 'low' | 'medium' | 'high') => void;
  setSoundEnabled: (enabled: boolean) => void;
  setMasterVolume: (vol: number) => void;
}

export const useGameStore = create<GameStoreState>((set) => ({
  token: localStorage.getItem('spacetype_token'),
  user: null,
  selectedShipId: 'falcon-x',
  engineColor: '#00E5FF',
  graphicsQuality: 'high',
  soundEnabled: true,
  masterVolume: 0.7,
  setAuth: (token, user) => {
    localStorage.setItem('spacetype_token', token);
    set({ token, user, selectedShipId: user.favoriteShip || 'falcon-x' });
  },
  logout: () => {
    localStorage.removeItem('spacetype_token');
    set({ token: null, user: null });
  },
  setSelectedShip: (selectedShipId) => set({ selectedShipId }),
  setEngineColor: (engineColor) => set({ engineColor }),
  setGraphicsQuality: (graphicsQuality) => set({ graphicsQuality }),
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
  setMasterVolume: (masterVolume) => set({ masterVolume }),
}));
