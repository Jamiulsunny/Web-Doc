import crypto from 'crypto';
import { RoomState, PlayerState } from '../../types/game';
import { RACE_TEXTS } from '../../constants/raceTexts';

export class RoomManager {
  private rooms: Map<string, RoomState> = new Map();

  private generateCode(): string {
    return crypto.randomBytes(3).toString('hex').toUpperCase();
  }

  public createRoom(params: {
    name: string;
    host: Omit<PlayerState, 'ready' | 'connected' | 'progress' | 'correctChars' | 'incorrectChars' | 'wpm' | 'accuracy' | 'position' | 'finished' | 'finishTimeMs'>;
    maxPlayers: 4 | 5 | 6 | 8;
    trackId: string;
    isPrivate: boolean;
  }): RoomState {
    const roomId = crypto.randomUUID();
    const roomCode = this.generateCode();
    const raceText = RACE_TEXTS[Math.floor(Math.random() * RACE_TEXTS.length)];

    const hostPlayer: PlayerState = {
      ...params.host,
      ready: true,
      connected: true,
      progress: 0,
      correctChars: 0,
      incorrectChars: 0,
      wpm: 0,
      accuracy: 100,
      position: 1,
      finished: false,
      finishTimeMs: null,
    };

    const room: RoomState = {
      roomId,
      roomCode,
      name: params.name,
      hostUserId: params.host.userId,
      isPrivate: params.isPrivate,
      maxPlayers: params.maxPlayers,
      trackId: params.trackId,
      status: 'waiting',
      raceText,
      startTimeMs: null,
      players: { [hostPlayer.userId]: hostPlayer },
      createdAt: Date.now(),
    };

    this.rooms.set(roomId, room);
    return room;
  }

  public getRoom(roomId: string): RoomState | undefined {
    return this.rooms.get(roomId);
  }

  public getRoomByCode(roomCode: string): RoomState | undefined {
    const normalized = roomCode.trim().toUpperCase();
    for (const room of this.rooms.values()) {
      if (room.roomCode === normalized) return room;
    }
    return undefined;
  }

  public listPublicRooms(): RoomState[] {
    return Array.from(this.rooms.values()).filter((r) => !r.isPrivate && r.status === 'waiting');
  }

  public deleteRoom(roomId: string): void {
    this.rooms.delete(roomId);
  }

  public recomputeRankings(room: RoomState): void {
    const sorted = Object.values(room.players).sort((a, b) => {
      if (a.finished && b.finished) {
        return (a.finishTimeMs ?? Infinity) - (b.finishTimeMs ?? Infinity);
      }
      if (a.finished) return -1;
      if (b.finished) return 1;
      if (b.progress !== a.progress) return b.progress - a.progress;
      return b.wpm - a.wpm;
    });
    sorted.forEach((p, idx) => {
      p.position = idx + 1;
    });
  }
}

export const roomManager = new RoomManager();
