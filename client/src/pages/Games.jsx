import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { gameAPI } from '../utils/api';
import { useAuthStore } from '../utils/store';

const games = [
  {
    id: 'word-match',
    name: 'Word Match',
    icon: '🔤',
    description: 'Match words with their translations',
    points: 50,
  },
  {
    id: 'memory',
    name: 'Memory Game',
    icon: '🧠',
    description: 'Flip cards and remember words',
    points: 50,
  },
  {
    id: 'fill-blank',
    name: 'Fill the Blank',
    icon: '📝',
    description: 'Complete sentences with missing words',
    points: 30,
  },
  {
    id: 'speed-challenge',
    name: 'Speed Challenge',
    icon: '⚡',
    description: 'Answer questions as fast as possible',
    points: 80,
  },
  {
    id: 'listening',
    name: 'Listening Quiz',
    icon: '🎧',
    description: 'Listen and identify words',
    points: 40,
  },
  {
    id: 'dialogue',
    name: 'Dialogue Builder',
    icon: '💬',
    description: 'Create natural conversations',
    points: 60,
  },
];

export default function Games() {
  const { user, updateUser } = useAuthStore();
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameInProgress, setGameInProgress] = useState(false);
  const [score, setScore] = useState(0);

  const handlePlayGame = (game) => {
    setSelectedGame(game);
    setGameInProgress(true);
  };

  const handleCompleteGame = async () => {
    try {
      // Mock game completion
      const mockScore = Math.floor(Math.random() * 100);
      await gameAPI.saveScore({
        gameType: selectedGame.id,
        languageId: '660000000000000000000001', // Mock ID
        score: mockScore,
        maxScore: 100,
        correctAnswers: Math.floor(mockScore / 10),
        totalQuestions: 10,
        duration: 120,
        difficulty: 'medium',
      });

      toast.success(`Congratulations! You scored ${mockScore} points!`);
      updateUser({ xp: user.xp + 30 });
      setGameInProgress(false);
      setSelectedGame(null);
      setScore(0);
    } catch (error) {
      toast.error('Failed to save game score');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (gameInProgress && selectedGame) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-64px)]">
          <motion.div
            className="glass rounded-2xl p-8 text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div className="text-6xl mb-6 animate-bounce">{selectedGame.icon}</motion.div>
            <h2 className="font-nunito font-bold text-3xl mb-4">{selectedGame.name}</h2>

            {/* Game content placeholder */}
            <div className="my-8 p-6 bg-white/10 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400 mb-4">Game in progress...</p>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl inline-block"
              >
                🎮
              </motion.div>
            </div>

            <motion.button
              onClick={handleCompleteGame}
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Complete Game
            </motion.button>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <motion.div className="mb-12" initial="hidden" animate="visible" variants={containerVariants}>
          <motion.h1 className="font-nunito font-bold text-4xl gradient-text mb-2" variants={itemVariants}>
            Games 🎮
          </motion.h1>
          <motion.p className="text-gray-600 dark:text-gray-400" variants={itemVariants}>
            Learn while having fun with interactive games
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {games.map((game) => (
            <motion.div
              key={game.id}
              className="glass rounded-2xl p-6 hover:scale-105 transition cursor-pointer"
              variants={itemVariants}
              onClick={() => handlePlayGame(game)}
              whileHover={{ y: -10 }}
            >
              <motion.div className="text-5xl mb-4">{game.icon}</motion.div>
              <h3 className="font-nunito font-bold text-xl mb-2">{game.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{game.description}</p>
              <motion.button
                className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Play Now (+{game.points} XP)
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
