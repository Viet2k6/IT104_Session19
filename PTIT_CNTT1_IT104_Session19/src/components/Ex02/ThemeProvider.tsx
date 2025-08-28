import { useState } from 'react';
import { ThemeContext } from './ThemeContext';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === 'light' ? '#fff' : '#222',
          color: theme === 'light' ? '#000' : '#fff',
          minHeight: '40vh',
          padding: '20px',
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
