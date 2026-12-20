import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User } from '../models/User';
import { env } from '../config/env';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

const registerSchema = z.object({
  username: z.string().min(3).max(24).regex(/^[a-zA-Z0-9_]+$/),
  email: z.string().email(),
  password: z.string().min(6).max(64),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid input.', details: parsed.error.flatten() });
  }
  const { username, email, password } = parsed.data;
  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    return res.status(409).json({ error: 'Username or email already in use.' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash });
  const token = jwt.sign({ userId: user._id.toString(), username: user.username }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  });
  return res.status(201).json({
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      level: user.level,
      xp: user.xp,
      credits: user.credits,
      rank: user.rank,
      favoriteShip: user.favoriteShip,
      unlockedShips: user.unlockedShips,
      totalRaces: user.totalRaces,
      totalWins: user.totalWins,
      bestWpm: user.bestWpm,
      bestAccuracy: user.bestAccuracy,
      completedLessons: user.completedLessons,
      achievements: user.achievements,
    },
  });
});

router.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid credentials format.' });
  const { email, password } = parsed.data;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: 'Invalid email or password.' });
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: 'Invalid email or password.' });
  const token = jwt.sign({ userId: user._id.toString(), username: user.username }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  });
  return res.json({
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      level: user.level,
      xp: user.xp,
      credits: user.credits,
      rank: user.rank,
      favoriteShip: user.favoriteShip,
      unlockedShips: user.unlockedShips,
      totalRaces: user.totalRaces,
      totalWins: user.totalWins,
      bestWpm: user.bestWpm,
      bestAccuracy: user.bestAccuracy,
      completedLessons: user.completedLessons,
      achievements: user.achievements,
    },
  });
});

router.get('/me', requireAuth, async (req: AuthRequest, res) => {
  const user = await User.findById(req.user!.userId).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'User not found.' });
  return res.json({ user });
});

export default router;
