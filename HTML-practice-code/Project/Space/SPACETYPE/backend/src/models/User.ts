import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  username: string;
  email: string;
  passwordHash: string;
  avatar: string;
  level: number;
  xp: number;
  credits: number;
  rank: string;
  favoriteShip: string;
  unlockedShips: string[];
  totalRaces: number;
  totalWins: number;
  bestWpm: number;
  averageWpm: number;
  bestAccuracy: number;
  completedLessons: string[];
  achievements: string[];
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true, trim: true, minlength: 3, maxlength: 24 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String, default: 'pilot-01' },
    level: { type: Number, default: 1 },
    xp: { type: Number, default: 0 },
    credits: { type: Number, default: 500 },
    rank: { type: String, default: 'Bronze Pilot' },
    favoriteShip: { type: String, default: 'falcon-x' },
    unlockedShips: { type: [String], default: ['falcon-x', 'nebula-pro'] },
    totalRaces: { type: Number, default: 0 },
    totalWins: { type: Number, default: 0 },
    bestWpm: { type: Number, default: 0 },
    averageWpm: { type: Number, default: 0 },
    bestAccuracy: { type: Number, default: 0 },
    completedLessons: { type: [String], default: [] },
    achievements: { type: [String], default: ['first-flight'] },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
