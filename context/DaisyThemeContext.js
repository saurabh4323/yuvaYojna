'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const DaisyThemeContext = createContext({
  theme: 'light',
  setTheme: () => {},
  themes: [],
});

export const useDaisyTheme = () => {
  const context = useContext(DaisyThemeContext);
  if (!context) {
    throw new Error('useDaisyTheme must be used within a DaisyThemeProvider');
  }
  return context;
};

export const DaisyThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);

  const themes = [
    "light", "dark", "cupcake", "bumblebee", "emerald", "corporate",
    "synthwave", "retro", "cyberpunk", "valentine", "halloween", "garden",
    "forest", "aqua", "lofi", "pastel", "fantasy", "wireframe", "black",
    "luxury", "dracula", "cmyk", "autumn", "business", "acid", "lemonade",
    "night", "coffee", "winter"
  ];

  useEffect(() => {
    // Check if there's a saved theme in localStorage
    const savedTheme = localStorage.getItem('daisyui-theme');
    if (savedTheme && themes.includes(savedTheme)) {
      setTheme(savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const defaultTheme = prefersDark ? 'dark' : 'light';
      setTheme(defaultTheme);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      // Apply theme to document
      document.documentElement.setAttribute('data-theme', theme);
      
      // Also update the body class for additional styling if needed
      document.body.className = document.body.className.replace(/theme-\w+/g, '');
      document.body.classList.add(`theme-${theme}`);
      
      // Save to localStorage
      localStorage.setItem('daisyui-theme', theme);
      
      // Dispatch custom event for other components that might need to know about theme changes
      window.dispatchEvent(new CustomEvent('themeChanged', { detail: theme }));
    }
  }, [theme, mounted]);

  const changeTheme = (newTheme) => {
    if (themes.includes(newTheme)) {
      setTheme(newTheme);
    }
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <DaisyThemeContext.Provider value={{ theme, setTheme: changeTheme, themes }}>
      {children}
    </DaisyThemeContext.Provider>
  );
};