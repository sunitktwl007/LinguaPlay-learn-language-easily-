import Game from '../models/Game.js';
import User from '../models/User.js';
import { checkAchievements } from '../utils/helpers.js';

// SAVE GAME SCORE
export const saveGameScore = async (req, res, next) => {
  try {
    const { gameType, languageId, score, maxScore, correctAnswers, totalQuestions, duration, difficulty } = req.body;

    // Validate input
    if (!gameType || !languageId || score === undefined || !maxScore) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Calculate XP earned
    const percentage = (score / maxScore) * 100;
    const xpEarned = Math.ceil((percentage / 100) * 50); // Max 50 XP per game

    // Save game record
    const game = await Game.create({
      userId: req.userId,
      gameType,
      languageId,
      score,
      maxScore,
      correctAnswers,
      totalQuestions,
      xpEarned,
      duration,
      difficulty,
    });

    // Update user stats
    const user = await User.findById(req.userId);
    user.xp += xpEarned;
    user.totalGamesPlayed += 1;

    // Check achievements
    const newBadges = await checkAchievements(user);
    user.badges.push(...newBadges);

    await user.save();

    res.status(201).json({
      message: 'Game score saved',
      game,
      xpEarned,
      userStats: {
        xp: user.xp,
        level: user.level,
        totalGamesPlayed: user.totalGamesPlayed,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET USER GAME HISTORY
export const getGameHistory = async (req, res, next) => {
  try {
    const games = await Game.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      games,
    });
  } catch (error) {
    next(error);
  }
};

// GET GAME STATS FOR LANGUAGE
export const getGameStats = async (req, res, next) => {
  try {
    const { languageId } = req.params;

    const games = await Game.find({
      userId: req.userId,
      languageId,
    });

    const stats = {
      totalGames: games.length,
      totalScore: games.reduce((sum, g) => sum + g.score, 0),
      averageScore: games.length > 0 ? (games.reduce((sum, g) => sum + g.score, 0) / games.length).toFixed(2) : 0,
      totalXp: games.reduce((sum, g) => sum + g.xpEarned, 0),
      bestScore: games.length > 0 ? Math.max(...games.map(g => g.score)) : 0,
    };

    res.json({
      stats,
      recentGames: games.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};
