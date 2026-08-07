import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useDarkMode } from '@/contexts/DarkModeContext';

export const DarkModeToggle: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <button
      onClick={toggleDarkMode}
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:bg-secondary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-slate-900"
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
    >
      {/* Sun Icon - visible in light mode */}
      <Sun
        className={`absolute w-5 h-5 text-yellow-500 transition-all duration-300 ${
          isDarkMode ? 'opacity-0 scale-0 rotate-90' : 'opacity-100 scale-100 rotate-0'
        }`}
      />
      
      {/* Moon Icon - visible in dark mode */}
      <Moon
        className={`absolute w-5 h-5 text-slate-200 transition-all duration-300 ${
          isDarkMode ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 -rotate-90'
        }`}
      />
    </button>
  );
};

export default DarkModeToggle;
