import jwt from 'jsonwebtoken';

export const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

export const calculateXPForLevel = (level) => {
  return level * 100; // 1st level: 100 xp, 2nd: 200 xp, etc.
};

export const getLevelFromXP = (totalXp) => {
  let level = 1;
  let requiredXp = 100;

  while (totalXp >= requiredXp) {
    totalXp -= requiredXp;
    level += 1;
    requiredXp = calculateXPForLevel(level);
  }

  return { level, currentXp: totalXp, requiredXp };
};

export const updateStreak = (user) => {
  const today = new Date().toDateString();
  const lastActivityDate = user.lastActivityDate ? new Date(user.lastActivityDate).toDateString() : null;
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  if (lastActivityDate === today) {
    // Already practiced today
    return user.streak;
  } else if (lastActivityDate === yesterday) {
    // Consecutive day
    user.streak += 1;
    if (user.streak > user.maxStreak) {
      user.maxStreak = user.streak;
    }
  } else {
    // Streak broken
    user.streak = 1;
  }

  user.lastActivityDate = new Date();
  return user.streak;
};

export const checkAchievements = async (user) => {
  const badges = [];

  if (user.streak >= 7 && !user.badges.find(b => b.id === 'week-streak')) {
    badges.push({
      id: 'week-streak',
      name: 'Week Warrior',
      icon: '🔥',
      unlockedAt: new Date(),
    });
  }

  if (user.xp >= 1000 && !user.badges.find(b => b.id === 'thousand-xp')) {
    badges.push({
      id: 'thousand-xp',
      name: 'XP Master',
      icon: '⭐',
      unlockedAt: new Date(),
    });
  }

  if (user.totalLessonsCompleted >= 10 && !user.badges.find(b => b.id === 'ten-lessons')) {
    badges.push({
      id: 'ten-lessons',
      name: 'Quick Learner',
      icon: '🚀',
      unlockedAt: new Date(),
    });
  }

  return badges;
};
