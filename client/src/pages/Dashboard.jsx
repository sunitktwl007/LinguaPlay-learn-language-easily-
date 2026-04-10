import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuthStore } from '../utils/store';
import { userAPI } from '../utils/api';
import { FiTrendingUp, FiFlame, FiAward } from 'react-icons/fi';

export default function Dashboard() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await userAPI.getStats();
        setStats(data.stats);
      } catch (error) {
        toast.error('Failed to load stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }} className="text-4xl">
            ⏳
          </motion.div>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Welcome */}
        <motion.div
          className="mb-12"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 className="font-nunito font-bold text-4xl gradient-text mb-2" variants={itemVariants}>
            Welcome back, {user?.username}! 👋
          </motion.h1>
          <motion.p className="text-gray-600 dark:text-gray-400" variants={itemVariants}>
            Keep up your momentum and expand your skills today
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* XP Card */}
          <motion.div className="glass rounded-2xl p-6" variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Total XP</h3>
              <FiTrendingUp className="text-primary text-2xl" />
            </div>
            <motion.div className="font-nunito font-bold text-3xl gradient-text mb-2">
              {stats?.xp || 0}
            </motion.div>
            {/* XP Progress Bar */}
            <div className="w-full bg-white/20 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '45%' }}
                transition={{ duration: 1 }}
              />
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">45% to next level</div>
          </motion.div>

          {/* Level Card */}
          <motion.div className="glass rounded-2xl p-6" variants={itemVariants}>
            <h3 className="font-semibold mb-4">Current Level</h3>
            <motion.div
              className="font-nunito font-bold text-3xl gradient-text"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Level {stats?.level || 1}
            </motion.div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Intermediate Learner</p>
          </motion.div>

          {/* Streak Card */}
          <motion.div className="glass rounded-2xl p-6" variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Streak</h3>
              <FiFlame className="text-danger text-2xl" />
            </div>
            <motion.div
              className="font-nunito font-bold text-3xl text-danger"
              initial={{ y: 10 }}
              animate={{ y: 0 }}
            >
              {stats?.streak || 0} days 🔥
            </motion.div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Best: {stats?.maxStreak || 0} days</p>
          </motion.div>
        </motion.div>

        {/* Learning Languages */}
        <motion.div
          className="glass rounded-2xl p-8 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2 className="font-nunito font-bold text-2xl mb-6" variants={itemVariants}>
            Languages You're Learning
          </motion.h2>
          {stats?.learningLanguages && stats.learningLanguages.length > 0 ? (
            <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4" variants={containerVariants}>
              {stats.learningLanguages.map((lang, idx) => (
                <motion.div
                  key={idx}
                  className="text-center p-4 rounded-lg bg-white/10 hover:bg-white/20 transition"
                  variants={itemVariants}
                >
                  <div className="text-4xl mb-2">{lang.languageId?.flag || '🌐'}</div>
                  <div className="font-semibold text-sm">{lang.languageId?.name || 'Unknown'}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">Level {lang.currentLevel}</div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">Start learning a new language to begin!</p>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="glass rounded-2xl p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2 className="font-nunito font-bold text-2xl mb-6" variants={itemVariants}>
            Quick Actions
          </motion.h2>
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-4" variants={containerVariants}>
            <motion.a
              href="/languages"
              className="p-4 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 hover:from-primary/30 hover:to-secondary/30 transition text-center font-semibold"
              variants={itemVariants}
            >
              📚 Choose Language
            </motion.a>
            <motion.a
              href="/games"
              className="p-4 rounded-lg bg-gradient-to-br from-accent/20 to-danger/20 hover:from-accent/30 hover:to-danger/30 transition text-center font-semibold"
              variants={itemVariants}
            >
              🎮 Play Games
            </motion.a>
            <motion.a
              href="/translate"
              className="p-4 rounded-lg bg-gradient-to-br from-secondary/20 to-primary/20 hover:from-secondary/30 hover:to-primary/30 transition text-center font-semibold"
              variants={itemVariants}
            >
              🔄 Translate
            </motion.a>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
