import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('theme_mode');
    return (saved as ThemeMode) || 'dark'; // Default to dark mode for premium feel
  });

  useEffect(() => {
    localStorage.setItem('theme_mode', mode);
    
    // Inject HTML variables for dark/light state
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
      root.style.setProperty('--bg-base', '#0B1120'); // Premium Dark Blue
      root.style.setProperty('--bg-surface', '#172237'); // Card Blue
      root.style.setProperty('--text-main', '#F8FAFC');
      root.style.setProperty('--text-muted', '#94A3B8');
      root.style.setProperty('--border-color', '#1E293B');
    } else {
      root.classList.remove('dark');
      root.style.setProperty('--bg-base', '#F8FAFC'); // Cool Light Slate
      root.style.setProperty('--bg-surface', '#FFFFFF');
      root.style.setProperty('--text-main', '#0F172A');
      root.style.setProperty('--text-muted', '#64748B');
      root.style.setProperty('--border-color', '#E2E8F0');
    }
  }, [mode]);

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};
