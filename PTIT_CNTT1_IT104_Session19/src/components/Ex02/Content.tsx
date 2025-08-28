import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export const Content = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <main style={{padding: '40px 20px',textAlign: 'center',color: theme === 'light' ? '#000' : '#fff',transition: 'all 0.3s ease'}}>
        <button
        onClick={toggleTheme}
        style={{padding: '10px 20px',fontSize: '15px',borderRadius: '6px',border: 'none',backgroundColor: '#007BFF',color: '#fff'}}
      >
        Toggle Theme
      </button>
      <p style={{ marginBottom: '12px', fontFamily: 'sans-serif'}}>
        Đây là phần nội dung chính của ứng dụng.
      </p>
      <p style={{ marginBottom: '20px', fontFamily: 'sans-serif'}}>
        Theme hiện tại: <strong>{theme.toUpperCase()}</strong>
      </p>
    </main>
  );
};
