import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema(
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
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
    },
    title: String,
    questions: [
      {
        questionText: String,
        type: {
          type: String,
          enum: ['multipleChoice', 'fillBlank', 'matching', 'essay'],
        },
        options: [String],
        correctAnswer: String,
        userAnswer: String,
        isCorrect: Boolean,
        xp: { type: Number, default: 5 },
      },
    ],
    score: Number,
    maxScore: Number,
    percentage: Number,
    totalTimeSpent: Number, // in seconds
    xpEarned: {
      type: Number,
      default: 0,
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Quiz', quizSchema);
