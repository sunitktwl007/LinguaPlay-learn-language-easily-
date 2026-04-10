import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { languageAPI } from '../utils/api';
import { FiChevronRight } from 'react-icons/fi';

export default function Lessons() {
  const { languageId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const data = await languageAPI.getLessons(languageId);
        setLessons(data.lessons);
      } catch (error) {
        toast.error('Failed to load lessons');
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [languageId]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div className="mb-12" initial="hidden" animate="visible" variants={containerVariants}>
          <motion.h1 className="font-nunito font-bold text-4xl gradient-text mb-2" variants={itemVariants}>
            Lessons 📚
          </motion.h1>
          <motion.p className="text-gray-600 dark:text-gray-400" variants={itemVariants}>
            Master the basics with our structured lessons
          </motion.p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-12">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }} className="text-4xl">
              ⏳
            </motion.div>
          </div>
        ) : (
          <motion.div className="space-y-4" initial="hidden" animate="visible" variants={containerVariants}>
            {lessons.map((lesson, idx) => (
              <motion.div
                key={lesson._id}
                className="glass rounded-2xl p-6 hover:bg-white/20 dark:hover:bg-gray-800/30 transition cursor-pointer group"
                variants={itemVariants}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-primary/20 text-primary text-sm font-semibold px-3 py-1 rounded-full">
                        Lesson {idx + 1}
                      </span>
                      <span className="text-xs text-gray-600 dark:text-gray-400">Level {lesson.level}</span>
                    </div>
                    <h3 className="font-nunito font-bold text-xl mb-1 group-hover:text-primary transition">
                      {lesson.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{lesson.description}</p>
                    <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-400">
                      <span>⏱️ {lesson.estimatedDuration || 15} min</span>
                      <span>⭐ +{lesson.xpReward} XP</span>
                    </div>
                  </div>
                  <motion.div whileHover={{ x: 10 }} className="text-2xl">
                    <FiChevronRight />
                  </motion.div>
                </div>

                {/* Progress bar (placeholder) */}
                <div className="mt-4 w-full bg-white/20 rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: `${(idx + 1) * 15}%` }} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
