import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiArrowRight, FiPlay, FiTrendingUp, FiAward } from 'react-icons/fi';

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="px-4 py-20 sm:py-32">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {/* Content */}
              <motion.div variants={itemVariants}>
                <motion.h1
                  className="font-nunito font-bold text-4xl sm:text-5xl lg:text-6xl mb-4 gradient-text"
                  variants={itemVariants}
                >
                  Learn Languages the Fun Way 🌍
                </motion.h1>
                <motion.p
                  className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed"
                  variants={itemVariants}
                >
                  Master languages through interactive games, quizzes, and engaging lessons. Track your progress, earn XP, and build streaks with LinguaPlay.
                </motion.p>

                <motion.div
                  className="flex gap-4 flex-wrap"
                  variants={itemVariants}
                >
                  <Link
                    to="/signup"
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-xl transition transform hover:-translate-y-1"
                  >
                    Start Learning <FiArrowRight className="inline ml-2" />
                  </Link>
                  <Link
                    to="/login"
                    className="px-8 py-4 rounded-xl glass text-dark dark:text-white font-semibold hover:bg-white/20 transition"
                  >
                    Sign In
                  </Link>
                </motion.div>

                {/* Stats */}
                <motion.div
                  className="mt-12 grid grid-cols-3 gap-4"
                  variants={itemVariants}
                >
                  <div className="glass p-4 rounded-xl text-center">
                    <div className="font-nunito font-bold text-2xl gradient-text">5</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Languages</div>
                  </div>
                  <div className="glass p-4 rounded-xl text-center">
                    <div className="font-nunito font-bold text-2xl gradient-text">100+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Lessons</div>
                  </div>
                  <div className="glass p-4 rounded-xl text-center">
                    <div className="font-nunito font-bold text-2xl gradient-text">18</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Games</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Illustration */}
              <motion.div
                className="relative h-96 hidden lg:block"
                variants={itemVariants}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl"
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-8xl">
                  📚
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="px-4 py-20 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h2
                className="font-nunito font-bold text-3xl sm:text-4xl mb-2 gradient-text"
                variants={itemVariants}
              >
                Why Choose LinguaPlay?
              </motion.h2>
              <motion.p
                className="text-gray-600 dark:text-gray-400 text-lg"
                variants={itemVariants}
              >
                Everything you need to master a new language
              </motion.p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              {[
                { icon: <FiPlay size={32} />, title: 'Interactive Games', desc: 'Learn through fun games' },
                { icon: <FiTrendingUp size={32} />, title: 'Track Progress', desc: 'XP and level system' },
                { icon: <FiAward size={32} />, title: 'Gamification', desc: 'Badges and streaks' },
                { icon: '🌍', title: 'Multi-Language', desc: '5+ languages to learn' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="glass p-6 rounded-xl text-center hover:scale-105 transition"
                  variants={itemVariants}
                >
                  <div className="text-4xl mb-4 flex justify-center">{feature.icon}</div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20">
          <div className="max-w- mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h2
                className="font-nunito font-bold text-3xl sm:text-4xl mb-6 gradient-text"
                variants={itemVariants}
              >
                Ready to Master a New Language?
              </motion.h2>
              <motion.p
                className="text-gray-600 dark:text-gray-400 mb-8"
                variants={itemVariants}
              >
                Join thousands of learners achieving their language goals
              </motion.p>
              <motion.div variants={itemVariants}>
                <Link
                  to="/signup"
                  className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-xl transition transform hover:-translate-y-1"
                >
                  Get Started Free
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
