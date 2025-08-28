import { useState } from 'react';

function RandomQuote() {
  const quotes = [
    'Học, học nữa, học mãi.',
    'Thất bại là mẹ thành công.',
    'Không gì là không thể.',
    'Kiến tha lâu đầy tổ.',
    'Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.',
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const getNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h2>🧠 Câu nói truyền cảm hứng hôm nay:</h2>
      <div style={{
        padding: '15px',
        marginBottom: '20px',
        fontStyle: 'italic',
        color: 'grey'
      }}>
        "{quote}"
      </div>
      <button style ={{padding: '10px', fontSize: '15px', backgroundColor: '#187be4ff', color: 'white', border: 'none', borderRadius: '5px'}} onClick={getNewQuote}>Lấy câu nói mới</button>
    </div>
  );
}

export default RandomQuote;
