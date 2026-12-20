import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { User } from '../models/User';
import { TypingResult } from '../models/TypingResult';
import { roomManager } from '../socket/rooms/roomManager';

const router = Router();

router.get('/rooms', (_req, res) => {
  res.json({ rooms: roomManager.listPublicRooms() });
});

router.get('/leaderboard', async (_req, res) => {
  const leaders = await User.find()
    .select('username avatar level xp rank totalRaces totalWins bestWpm bestAccuracy')
    .sort({ bestWpm: -1, totalWins: -1 })
    .limit(50);
  res.json({ leaders });
});

const saveResultSchema = z.object({
  mode: z.enum(['time', 'words', 'sentence', 'paragraph', 'custom', 'accuracy', 'speed', 'lesson']),
  wpm: z.number().min(0).max(300),
  netWpm: z.number().min(0).max(300),
  cpm: z.number().min(0).max(1500),
  accuracy: z.number().min(0).max(100),
  correctChars: z.number().min(0),
  incorrectChars: z.number().min(0),
  durationSeconds: z.number().min(1),
  lessonId: z.string().optional(),
});

router.post('/typing-results', requireAuth, async (req: AuthRequest, res) => {
  const parsed = saveResultSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid result data.' });

  const data = parsed.data;
  const result = await TypingResult.create({
    userId: req.user!.userId,
    ...data,
  });

  const update: Record<string, unknown> = {
    $inc: { xp: data.mode === 'lesson' ? 60 : 30, credits: 25 },
    $max: { bestWpm: data.netWpm, bestAccuracy: data.accuracy },
  };
  if (data.lessonId) {
    update.$addToSet = { completedLessons: data.lessonId };
  }
  await User.findByIdAndUpdate(req.user!.userId, update);

  res.status(201).json({ result });
});

export default router;
