"use client";

import { createContext, useContext, useState, useEffect } from "react";

// Context create karo
const ThemeContext = createContext();

// Provider Component
export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  // Initial theme load karo localStorage se
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      const isDark = savedTheme === "dark";
      setDarkMode(isDark);
      document.documentElement.classList.toggle("dark", isDark);
    }
  }, []);

  // Theme change pe HTML aur localStorage update karo
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook banado jo directly use ho sake
export function useTheme() {
  return useContext(ThemeContext);
}
