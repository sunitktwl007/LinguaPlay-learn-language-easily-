import create from 'zustand';
import { authAPI, userAPI } from './api';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,

  signup: async (username, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { user, token } = await authAPI.signup({ username, email, password });
      localStorage.setItem('token', token);
      set({ user, token, isLoading: false });
      return { success: true };
    } catch (error) {
      set({ error: error.error || 'Signup failed', isLoading: false });
      return { success: false, error };
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { user, token } = await authAPI.login({ email, password });
      localStorage.setItem('token', token);
      set({ user, token, isLoading: false });
      return { success: true };
    } catch (error) {
      set({ error: error.error || 'Login failed', isLoading: false });
      return { success: false, error };
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  verifyToken: async () => {
    if (!localStorage.getItem('token')) return;

    try {
      const { user } = await authAPI.verify();
      set({ user });
      return user;
    } catch (error) {
      localStorage.removeItem('token');
      set({ user: null, token: null });
    }
  },

  updateUser: (updates) => {
    set((state) => ({
      user: { ...state.user, ...updates },
    }));
  },
}));

export const useLanguageStore = create((set) => ({
  languages: [],
  selectedLanguage: null,
  lessons: [],
  isLoading: false,

  setLanguages: (languages) => set({ languages }),
  setSelectedLanguage: (language) => set({ selectedLanguage: language }),
  setLessons: (lessons) => set({ lessons }),
  setIsLoading: (loading) => set({ isLoading: loading }),
}));

export const useGameStore = create((set) => ({
  score: 0,
  gameType: null,
  isPlaying: false,

  setScore: (score) => set({ score }),
  setGameType: (gameType) => set({ gameType }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
}));
