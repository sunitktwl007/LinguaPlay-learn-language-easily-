import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '../utils/store';
import useDarkMode from '../hooks/useDarkMode';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggle } = useDarkMode();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 glass backdrop-blur-lg border-b border-white/10 dark:border-gray-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
              LP
            </div>
            <span className="font-nunito font-bold text-lg gradient-text hidden sm:inline">LinguaPlay</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <>
                <Link to="/dashboard" className="text-sm hover:text-primary transition">
                  Dashboard
                </Link>
                <Link to="/languages" className="text-sm hover:text-primary transition">
                  Learn
                </Link>
                <Link to="/games" className="text-sm hover:text-primary transition">
                  Games
                </Link>
                <Link to="/translate" className="text-sm hover:text-primary transition">
                  Translate
                </Link>
                <Link to="/profile" className="text-sm hover:text-primary transition">
                  Profile
                </Link>
              </>
            ) : null}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Dark mode toggle */}
            <button
              onClick={toggle}
              className="p-2 rounded-lg hover:bg-white/10 dark:hover:bg-gray-700/50 transition"
              aria-label="Toggle dark mode"
            >
              {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {/* Auth buttons */}
            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-danger/10 text-danger hover:bg-danger/20 text-sm font-semibold transition hidden md:block"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-sm font-semibold transition hidden sm:block"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg transition"
                >
                  Sign Up
                </Link>
              </>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 dark:border-gray-700/50 animate-slide-in-up">
            {user ? (
              <>
                <Link to="/dashboard" className="block py-2 px-4 hover:bg-white/5 rounded">
                  Dashboard
                </Link>
                <Link to="/languages" className="block py-2 px-4 hover:bg-white/5 rounded">
                  Learn
                </Link>
                <Link to="/games" className="block py-2 px-4 hover:bg-white/5 rounded">
                  Games
                </Link>
                <Link to="/translate" className="block py-2 px-4 hover:bg-white/5 rounded">
                  Translate
                </Link>
                <Link to="/profile" className="block py-2 px-4 hover:bg-white/5 rounded">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-2 px-4 text-danger hover:bg-danger/5 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 px-4 hover:bg-white/5 rounded">
                  Login
                </Link>
                <Link to="/signup" className="block py-2 px-4 hover:bg-white/5 rounded">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
