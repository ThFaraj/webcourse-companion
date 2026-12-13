// src/context/ThemeContext.jsx — Global Light/Dark Theme Context (React Lecture 8)
// Uses the exact 3-step Context API pattern:
//   1) createContext()
//   2) <ThemeContext.Provider value={...}>
//   3) Custom hook useTheme() wrapping useContext()

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Load saved preference from localStorage (defaults to 'dark')
  const [theme, setTheme] = useState(() => localStorage.getItem('swe381_theme_v2') || 'dark');

  // Sync the HTML root attribute and localStorage whenever theme changes (JS L5 DOM + React L7 useEffect)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('swe381_theme_v2', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
