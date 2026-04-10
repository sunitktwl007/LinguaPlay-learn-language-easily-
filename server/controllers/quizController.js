import Quiz from '../models/Quiz.js';
import User from '../models/User.js';
import { checkAchievements } from '../utils/helpers.js';

// SUBMIT QUIZ
export const submitQuiz = async (req, res, next) => {
  try {
    const { languageId, lessonId, questions, totalTimeSpent } = req.body;

    if (!questions || !Array.isArray(questions)) {
      return res.status(400).json({ error: 'Invalid questions format' });
    }

    // Calculate score
    let score = 0;
    const processedQuestions = questions.map(q => {
      const isCorrect = q.userAnswer === q.correctAnswer;
      if (isCorrect) score += q.xp || 5;

      return {
        ...q,
        isCorrect,
      };
    });

    const maxScore = questions.reduce((sum, q) => sum + (q.xp || 5), 0);
    const percentage = (score / maxScore) * 100;

    // Save quiz
    const quiz = await Quiz.create({
      userId: req.userId,
      languageId,
      lessonId,
      questions: processedQuestions,
      score,
      maxScore,
      percentage,
      totalTimeSpent,
      xpEarned: Math.ceil(score),
    });

    // Update user
    const user = await User.findById(req.userId);
    user.xp += quiz.xpEarned;
    user.totalLessonsCompleted += 1;

    // Check achievements
    const newBadges = await checkAchievements(user);
    user.badges.push(...newBadges);

    await user.save();

    res.status(201).json({
      message: 'Quiz submitted',
      quiz,
      userStats: {
        xp: user.xp,
        totalLessonsCompleted: user.totalLessonsCompleted,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET QUIZ HISTORY
export const getQuizHistory = async (req, res, next) => {
  try {
    const quizzes = await Quiz.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      quizzes,
    });
  } catch (error) {
    next(error);
  }
};

// GET QUIZ STATS FOR LANGUAGE
export const getQuizStats = async (req, res, next) => {
  try {
    const { languageId } = req.params;

    const quizzes = await Quiz.find({
      userId: req.userId,
      languageId,
    });

    const stats = {
      totalQuizzes: quizzes.length,
      averageScore: quizzes.length > 0 ? (quizzes.reduce((sum, q) => sum + q.percentage, 0) / quizzes.length).toFixed(2) : 0,
      totalXp: quizzes.reduce((sum, q) => sum + q.xpEarned, 0),
      averagePercentage: quizzes.length > 0 ? (quizzes.reduce((sum, q) => sum + q.percentage, 0) / quizzes.length).toFixed(2) : 0,
    };

    res.json({
      stats,
      recentQuizzes: quizzes.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};
