import User from '../models/User.js';
import { getLevelFromXP, checkAchievements } from '../utils/helpers.js';

// GET USER PROFILE
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const levelInfo = getLevelFromXP(user.xp);

    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        xp: user.xp,
        level: levelInfo.level,
        currentXp: levelInfo.currentXp,
        requiredXp: levelInfo.requiredXp,
        streak: user.streak,
        maxStreak: user.maxStreak,
        totalLessonsCompleted: user.totalLessonsCompleted,
        totalGamesPlayed: user.totalGamesPlayed,
        badges: user.badges,
        preferences: user.preferences,
        learningLanguages: user.learningLanguages,
      },
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE PROFILE
export const updateProfile = async (req, res, next) => {
  try {
    const { username, avatar, darkMode, soundEnabled, notificationsEnabled } = req.body;

    const updateData = {};
    if (username) updateData.username = username;
    if (avatar) updateData.avatar = avatar;
    if (darkMode !== undefined) updateData['preferences.darkMode'] = darkMode;
    if (soundEnabled !== undefined) updateData['preferences.soundEnabled'] = soundEnabled;
    if (notificationsEnabled !== undefined) updateData['preferences.notificationsEnabled'] = notificationsEnabled;

    const user = await User.findByIdAndUpdate(req.userId, updateData, { new: true });

    res.json({
      message: 'Profile updated',
      user: {
        id: user._id,
        username: user.username,
        avatar: user.avatar,
        preferences: user.preferences,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET USER STATS
export const getStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
      .populate('learningLanguages.languageId', 'name flag');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const levelInfo = getLevelFromXP(user.xp);

    res.json({
      stats: {
        xp: user.xp,
        level: levelInfo.level,
        streak: user.streak,
        maxStreak: user.maxStreak,
        totalLessonsCompleted: user.totalLessonsCompleted,
        totalGamesPlayed: user.totalGamesPlayed,
        badges: user.badges,
        learningLanguages: user.learningLanguages,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ADD XP
export const addXP = async (req, res, next) => {
  try {
    const { xp } = req.body;

    if (!xp || xp <= 0) {
      return res.status(400).json({ error: 'Invalid XP amount' });
    }

    const user = await User.findById(req.userId);
    user.xp += xp;

    // Check achievements
    const newBadges = await checkAchievements(user);
    user.badges.push(...newBadges);

    await user.save();

    const levelInfo = getLevelFromXP(user.xp);

    res.json({
      message: 'XP added',
      user: {
        xp: user.xp,
        level: levelInfo.level,
        badges: user.badges,
      },
    });
  } catch (error) {
    next(error);
  }
};

// START LEARNING LANGUAGE
export const startLanguage = async (req, res, next) => {
  try {
    const { languageId } = req.body;

    const user = await User.findById(req.userId);

    // Check if already learning
    const alreadyLearning = user.learningLanguages.find(
      l => l.languageId.toString() === languageId
    );

    if (!alreadyLearning) {
      user.learningLanguages.push({
        languageId,
        startedAt: new Date(),
      });
      await user.save();
    }

    res.json({
      message: 'Language learning started',
      learningLanguages: user.learningLanguages,
    });
  } catch (error) {
    next(error);
  }
};
