import { useState, useEffect } from 'react';

function KeyTracker() {
  const [lastKey, setLastKey] = useState('');
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setLastKey(e.key);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div
      style={{fontFamily: 'sans-serif',textAlign: 'center',padding: '40px',}}
    >
      <h2>⌨️ Phím bạn vừa nhấn:</h2>
      <div
        style={{fontSize: '48px',border: '2px dashed black',padding: '20px',display: 'inline-block',borderRadius: '12px',minWidth: '80px',}}
      >
        {lastKey ? lastKey : ''}
      </div>
    </div>
  );
}

export default KeyTracker;
