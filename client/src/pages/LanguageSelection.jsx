import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { languageAPI, userAPI } from '../utils/api';

export default function LanguageSelection() {
  const navigate = useNavigate();
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const data = await languageAPI.getAll();
        setLanguages(data.languages);
      } catch (error) {
        toast.error('Failed to load languages');
      } finally {
        setLoading(false);
      }
    };

    fetchLanguages();
  }, []);

  const handleSelectLanguage = async (languageId) => {
    try {
      await userAPI.startLanguage(languageId);
      toast.success('Language selected!');
      navigate(`/lessons/${languageId}`);
    } catch (error) {
      toast.error('Failed to select language');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 className="font-nunito font-bold text-4xl gradient-text mb-4" variants={itemVariants}>
            Choose a Language 🌍
          </motion.h1>
          <motion.p className="text-gray-600 dark:text-gray-400" variants={itemVariants}>
            Select a language to start your learning journey
          </motion.p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }} className="text-4xl">
              ⏳
            </motion.div>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {languages.map((lang) => (
              <motion.div
                key={lang._id}
                className="glass rounded-2xl p-8 text-center hover:scale-105 transition cursor-pointer"
                variants={itemVariants}
                onClick={() => handleSelectLanguage(lang._id)}
              >
                <motion.div className="text-6xl mb-4">{lang.flag}</motion.div>
                <h3 className="font-nunito font-bold text-2xl mb-2">{lang.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{lang.description}</p>
                <div className="flex justify-between items-center text-xs text-gray-600 dark:text-gray-400 mb-4">
                  <span>📚 {lang.totalLessons} lessons</span>
                  <span className="capitalize">{lang.difficulty}</span>
                </div>
                <motion.button
                  className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Learning
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
