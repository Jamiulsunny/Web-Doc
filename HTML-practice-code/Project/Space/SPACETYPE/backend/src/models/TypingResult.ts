import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ITypingResult extends Document {
  userId: Types.ObjectId;
  mode: 'time' | 'words' | 'sentence' | 'paragraph' | 'custom' | 'accuracy' | 'speed' | 'lesson';
  wpm: number;
  netWpm: number;
  cpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  durationSeconds: number;
  lessonId?: string;
  createdAt: Date;
}

const TypingResultSchema = new Schema<ITypingResult>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    mode: { type: String, required: true },
    wpm: { type: Number, required: true },
    netWpm: { type: Number, required: true },
    cpm: { type: Number, required: true },
    accuracy: { type: Number, required: true },
    correctChars: { type: Number, required: true },
    incorrectChars: { type: Number, required: true },
    durationSeconds: { type: Number, required: true },
    lessonId: { type: String },
  },
  { timestamps: true }
);

TypingResultSchema.index({ wpm: -1, accuracy: -1 });

export const TypingResult = mongoose.model<ITypingResult>('TypingResult', TypingResultSchema);
