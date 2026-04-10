import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    languageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Language',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    level: {
      type: Number,
      required: true,
    },
    order: Number,
    content: [
      {
        type: {
          type: String,
          enum: ['vocabulary', 'grammar', 'dialogue'],
        },
        title: String,
        items: [
          {
            original: String,
            translation: String,
            pronunciation: String,
            image: String,
          },
        ],
      },
    ],
    xpReward: {
      type: Number,
      default: 10,
    },
    estimatedDuration: Number, // in minutes
  },
  { timestamps: true }
);

export default mongoose.model('Lesson', lessonSchema);
