import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { roomManager } from './rooms/roomManager';
import { validateTypingProgress } from '../game/typing/validator';
import { ALLOWED_CAPACITIES } from '../constants/raceTexts';
import { RaceResult } from '../models/RaceResult';
import { User } from '../models/User';

interface AuthPayload {
  userId: string;
  username: string;
}

export function initializeSocketServer(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: {
      origin: env.CLIENT_ORIGIN,
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token as string | undefined;
    if (!token) {
      return next(new Error('Authentication token required for multiplayer.'));
    }
    try {
      const payload = jwt.verify(token, env.JWT_SECRET) as AuthPayload;
      socket.data.user = payload;
      next();
    } catch {
      next(new Error('Invalid or expired token.'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const user = socket.data.user as AuthPayload;

    socket.on('room:create', (payload: {
      name: string;
      maxPlayers: 4 | 5 | 6 | 8;
      trackId: string;
      isPrivate: boolean;
      shipId?: string;
      engineColor?: string;
      avatar?: string;
    }, cb?: Function) => {
      if (!ALLOWED_CAPACITIES.includes(payload.maxPlayers)) {
        return cb?.({ error: 'Capacity must be 4, 5, 6, or 8 players.' });
      }
      const room = roomManager.createRoom({
        name: payload.name?.trim() || `${user.username}'s Orbit`,
        maxPlayers: payload.maxPlayers,
        trackId: payload.trackId || 'nebula-circuit',
        isPrivate: Boolean(payload.isPrivate),
        host: {
          socketId: socket.id,
          userId: user.userId,
          username: user.username,
          avatar: payload.avatar || 'pilot-01',
          shipId: payload.shipId || 'falcon-x',
          engineColor: payload.engineColor || '#00E5FF',
        },
      });
      socket.join(room.roomId);
      socket.data.roomId = room.roomId;
      socket.emit('room:created', room);
      io.emit('rooms:list', roomManager.listPublicRooms());
      cb?.({ ok: true, room });
    });

    socket.on('room:join', (payload: {
      roomId?: string;
      roomCode?: string;
      shipId?: string;
      engineColor?: string;
      avatar?: string;
    }, cb?: Function) => {
      const room = payload.roomId
        ? roomManager.getRoom(payload.roomId)
        : payload.roomCode
        ? roomManager.getRoomByCode(payload.roomCode)
        : undefined;

      if (!room) return cb?.({ error: 'Room not found.' });
      if (room.status !== 'waiting' && !room.players[user.userId]) {
        return cb?.({ error: 'Race already in progress.' });
      }
      const currentCount = Object.keys(room.players).length;
      if (!room.players[user.userId] && currentCount >= room.maxPlayers) {
        return cb?.({ error: 'Room is at full capacity.' });
      }

      if (room.players[user.userId]) {
        room.players[user.userId].socketId = socket.id;
        room.players[user.userId].connected = true;
      } else {
        room.players[user.userId] = {
          socketId: socket.id,
          userId: user.userId,
          username: user.username,
          avatar: payload.avatar || 'pilot-01',
          shipId: payload.shipId || 'falcon-x',
          engineColor: payload.engineColor || '#00E5FF',
          ready: false,
          connected: true,
          progress: 0,
          correctChars: 0,
          incorrectChars: 0,
          wpm: 0,
          accuracy: 100,
          position: currentCount + 1,
          finished: false,
          finishTimeMs: null,
        };
      }

      socket.join(room.roomId);
      socket.data.roomId = room.roomId;
      io.to(room.roomId).emit('room:updated', room);
      socket.emit('room:joined', room);
      cb?.({ ok: true, room });
    });

    socket.on('player:ready', (payload: { roomId: string; ready: boolean }) => {
      const room = roomManager.getRoom(payload.roomId);
      if (!room || !room.players[user.userId]) return;
      room.players[user.userId].ready = payload.ready;
      io.to(room.roomId).emit('room:updated', room);
    });

    socket.on('race:request-start', (payload: { roomId: string }, cb?: Function) => {
      const room = roomManager.getRoom(payload.roomId);
      if (!room) return cb?.({ error: 'Room not found.' });
      if (room.hostUserId !== user.userId) return cb?.({ error: 'Only host can start race.' });
      if (room.status !== 'waiting') return cb?.({ error: 'Race already started.' });

      room.status = 'countdown';
      io.to(room.roomId).emit('room:updated', room);

      let count = 3;
      const interval = setInterval(() => {
        io.to(room.roomId).emit('race:countdown', { count });
        count--;
        if (count < 0) {
          clearInterval(interval);
          room.status = 'racing';
          room.startTimeMs = Date.now();
          io.to(room.roomId).emit('race:started', {
            roomId: room.roomId,
            raceText: room.raceText,
            startTimeMs: room.startTimeMs,
          });
        }
      }, 1000);

      cb?.({ ok: true });
    });

    socket.on('race:typing-update', async (payload: { roomId: string; typedText: string }) => {
      const room = roomManager.getRoom(payload.roomId);
      if (!room || room.status !== 'racing' || !room.startTimeMs) return;
      const player = room.players[user.userId];
      if (!player || player.finished) return;

      const elapsedMs = Date.now() - room.startTimeMs;
      const result = validateTypingProgress(room.raceText, payload.typedText || '', elapsedMs);

      player.correctChars = result.correctChars;
      player.incorrectChars = result.incorrectChars;
      player.progress = result.progress;
      player.wpm = result.wpm;
      player.accuracy = result.accuracy;

      if (result.finished && !player.finished) {
        player.finished = true;
        player.finishTimeMs = elapsedMs;
      }

      roomManager.recomputeRankings(room);
      io.to(room.roomId).emit('race:progress', {
        roomId: room.roomId,
        players: Object.values(room.players),
      });

      const allFinished = Object.values(room.players).every((p) => p.finished || !p.connected);
      if (allFinished) {
        room.status = 'finished';
        const results = Object.values(room.players).sort((a, b) => a.position - b.position);
        io.to(room.roomId).emit('race:results', { roomId: room.roomId, results });
        try {
          await RaceResult.create({
            roomId: room.roomId,
            trackId: room.trackId,
            raceText: room.raceText,
            participants: results.map((p) => ({
              userId: p.userId,
              username: p.username,
              shipId: p.shipId,
              position: p.position,
              wpm: p.wpm,
              accuracy: p.accuracy,
              finishTimeMs: p.finishTimeMs,
              progress: p.progress,
            })),
            winnerId: results[0]?.userId,
          });
          for (const p of results) {
            const xpGain = p.position === 1 ? 150 : 75;
            await User.findByIdAndUpdate(p.userId, {
              $inc: {
                totalRaces: 1,
                totalWins: p.position === 1 ? 1 : 0,
                xp: xpGain,
                credits: p.position === 1 ? 120 : 50,
              },
              $max: { bestWpm: p.wpm, bestAccuracy: p.accuracy },
            });
          }
        } catch (err) {
          console.error('[RaceResult] Save error:', err);
        }
      }
    });

    socket.on('room:leave', (payload: { roomId: string }) => {
      const room = roomManager.getRoom(payload.roomId);
      if (!room) return;
      delete room.players[user.userId];
      socket.leave(room.roomId);
      if (Object.keys(room.players).length === 0) {
        roomManager.deleteRoom(room.roomId);
      } else {
        if (room.hostUserId === user.userId) {
          room.hostUserId = Object.keys(room.players)[0];
        }
        io.to(room.roomId).emit('room:updated', room);
      }
      io.emit('rooms:list', roomManager.listPublicRooms());
    });

    socket.on('disconnect', () => {
      const roomId = socket.data.roomId as string | undefined;
      if (!roomId) return;
      const room = roomManager.getRoom(roomId);
      if (!room || !room.players[user.userId]) return;
      room.players[user.userId].connected = false;
      io.to(roomId).emit('player:disconnected', { userId: user.userId });
      io.to(roomId).emit('room:updated', room);
    });
  });

  return io;
}
