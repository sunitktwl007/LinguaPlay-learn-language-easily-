import mongoose from 'mongoose';

const languageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
    },
    flag: {
      type: String,
      required: true,
    },
    description: String,
    totalLessons: {
      type: Number,
      default: 0,
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    icon: String,
    color: String,
  },
  { timestamps: true }
);

export default mongoose.model('Language', languageSchema);
