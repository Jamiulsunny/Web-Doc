import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IRaceParticipantResult {
  userId: string;
  username: string;
  shipId: string;
  position: number;
  wpm: number;
  accuracy: number;
  finishTimeMs: number | null;
  progress: number;
}

export interface IRaceResult extends Document {
  roomId: string;
  trackId: string;
  raceText: string;
  participants: IRaceParticipantResult[];
  winnerId?: Types.ObjectId | string;
  createdAt: Date;
}

const RaceResultSchema = new Schema<IRaceResult>(
  {
    roomId: { type: String, required: true, index: true },
    trackId: { type: String, required: true },
    raceText: { type: String, required: true },
    participants: [
      {
        userId: String,
        username: String,
        shipId: String,
        position: Number,
        wpm: Number,
        accuracy: Number,
        finishTimeMs: Number,
        progress: Number,
      },
    ],
    winnerId: { type: String },
  },
  { timestamps: true }
);

export const RaceResult = mongoose.model<IRaceResult>('RaceResult', RaceResultSchema);
