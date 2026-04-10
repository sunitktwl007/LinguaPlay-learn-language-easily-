import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuthStore } from '../utils/store';
import { userAPI } from '../utils/api';
import { FiEdit2, FiLogOut } from 'react-icons/fi';

export default function Profile() {
  const { user, logout, updateUser } = useAuthStore();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ username: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await userAPI.getProfile();
        setProfile(data.user);
        setFormData({ username: data.user.username });
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdateProfile = async () => {
    try {
      await userAPI.updateProfile(formData);
      setProfile({ ...profile, ...formData });
      updateUser({ ...user, ...formData });
      setEditing(false);
      toast.success('Profile updated!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          className="mb-12"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 className="font-nunito font-bold text-4xl gradient-text mb-2" variants={itemVariants}>
            Profile 👤
          </motion.h1>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          className="glass rounded-2xl p-8 mb-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div className="flex items-start justify-between mb-8" variants={itemVariants}>
            <div className="flex items-center gap-6">
              <motion.div
                className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold text-white"
                whileHover={{ scale: 1.1 }}
              >
                {profile?.avatar?.charAt(0) || 'U'}
              </motion.div>
              <div>
                <h2 className="font-nunito font-bold text-2xl">{profile?.username}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">{profile?.email}</p>
              </div>
            </div>

            {editing ? (
              <div className="flex gap-2">
                <motion.button
                  onClick={handleUpdateProfile}
                  className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold"
                  whileHover={{ scale: 1.05 }}
                >
                  Save
                </motion.button>
                <motion.button
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 rounded-lg bg-white/10 text-sm font-semibold"
                  whileHover={{ scale: 1.05 }}
                >
                  Cancel
                </motion.button>
              </div>
            ) : (
              <motion.button
                onClick={() => setEditing(true)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                whileHover={{ scale: 1.05 }}
              >
                <FiEdit2 size={20} />
              </motion.button>
            )}
          </motion.div>

          {editing && (
            <motion.div className="mb-6" variants={itemVariants}>
              <label className="block text-sm font-semibold mb-2">Username</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 dark:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </motion.div>
          )}
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {[
            { label: 'Level', value: profile?.level || 1, icon: '⭐' },
            { label: 'Total XP', value: profile?.xp || 0, icon: '⚡' },
            { label: 'Streak', value: `${profile?.streak || 0} days`, icon: '🔥' },
            { label: 'Lessons', value: profile?.totalLessonsCompleted || 0, icon: '📚' },
          ].map((stat, idx) => (
            <motion.div key={idx} className="glass rounded-xl p-4 text-center" variants={itemVariants}>
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="font-nunito font-bold text-xl gradient-text">{stat.value}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Badges */}
        <motion.div
          className="glass rounded-2xl p-8 mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h3 className="font-nunito font-bold text-xl mb-6" variants={itemVariants}>
            Achievements 🏆
          </motion.h3>
          <motion.div className="grid grid-cols-3 md:grid-cols-6 gap-4" variants={containerVariants}>
            {profile?.badges && profile.badges.length > 0 ? (
              profile.badges.map((badge, idx) => (
                <motion.div
                  key={idx}
                  className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                  variants={itemVariants}
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-3xl">{badge.icon}</div>
                </motion.div>
              ))
            ) : (
              <p className="text-sm text-gray-600 dark:text-gray-400">No badges yet. Keep learning!</p>
            )}
          </motion.div>
        </motion.div>

        {/* Settings */}
        <motion.div
          className="glass rounded-2xl p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h3 className="font-nunito font-bold text-xl mb-6" variants={itemVariants}>
            Settings ⚙️
          </motion.h3>
          <motion.div className="space-y-4" variants={containerVariants}>
            <motion.button
              className="w-full text-left px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center justify-between"
              variants={itemVariants}
              whileHover={{ x: 5 }}
            >
              <span>Dark Mode</span>
              <span className="text-sm">Off</span>
            </motion.button>
            <motion.button
              className="w-full text-left px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition flex items-center justify-between"
              variants={itemVariants}
              whileHover={{ x: 5 }}
            >
              <span>Notifications</span>
              <span className="text-sm">On</span>
            </motion.button>
            <motion.button
              onClick={logout}
              className="w-full text-left px-4 py-3 rounded-lg bg-danger/10 text-danger hover:bg-danger/20 transition flex items-center gap-2 font-semibold"
              variants={itemVariants}
              whileHover={{ x: 5 }}
            >
              <FiLogOut size={18} />
              Logout
            </motion.button>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
