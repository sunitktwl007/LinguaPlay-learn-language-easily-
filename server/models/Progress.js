import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    languageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Language',
      required: true,
    },
    completedLessons: [
      {
        lessonId: mongoose.Schema.Types.ObjectId,
        completedAt: Date,
        xpEarned: Number,
      },
    ],
    currentLevel: {
      type: Number,
      default: 1,
    },
    totalXp: {
      type: Number,
      default: 0,
    },
    practiceStreak: {
      type: Number,
      default: 0,
    },
    lastPracticeDate: Date,
    totalPracticeDays: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Progress', progressSchema);
