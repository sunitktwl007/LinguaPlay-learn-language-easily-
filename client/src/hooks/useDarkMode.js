import { create } from 'zustand';

const useDarkMode = create((set) => ({
  isDark: localStorage.getItem('darkMode') === 'true' || false,
  toggle: () => {
    set((state) => {
      const newDark = !state.isDark;
      localStorage.setItem('darkMode', newDark);
      return { isDark: newDark };
    });
  },
}));

export default useDarkMode;
