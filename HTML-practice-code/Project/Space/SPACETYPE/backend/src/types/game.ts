export type RoomStatus = 'waiting' | 'countdown' | 'racing' | 'finished';

export interface PlayerState {
  socketId: string;
  userId: string;
  username: string;
  avatar: string;
  shipId: string;
  engineColor: string;
  ready: boolean;
  connected: boolean;
  progress: number; // 0 to 100
  correctChars: number;
  incorrectChars: number;
  wpm: number;
  accuracy: number;
  position: number;
  finished: boolean;
  finishTimeMs: number | null;
}

export interface RoomState {
  roomId: string;
  roomCode: string;
  name: string;
  hostUserId: string;
  isPrivate: boolean;
  maxPlayers: 4 | 5 | 6 | 8;
  trackId: string;
  status: RoomStatus;
  raceText: string;
  startTimeMs: number | null;
  players: Record<string, PlayerState>;
  createdAt: number;
}
