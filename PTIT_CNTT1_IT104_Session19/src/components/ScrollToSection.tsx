import { useRef } from 'react';

function ScrollToSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const handleScroll = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <div
        style={{
          height: '40vh',
          backgroundColor: '#007BFF',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px',
        }}
      >
        <h1 style={{ fontSize: '45px', margin: '0' }}>🧭 Cuộn tới nội dung</h1>
        <button
          onClick={handleScroll}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            borderRadius: '8px',
            backgroundColor: '#fff',
            color: '#007BFF',
            cursor: 'pointer',
            border: 'none',
            marginTop: '20px',
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>
      <div
        ref={contentRef}
        style={{
          padding: '40px',
          backgroundColor: '#f0f0f0',
          minHeight: '60vh',
          color: '#333',
        }}
      >
        <p style={{ textAlign: 'left' }}>
          Đây là nội dung giả lập để tạo khoảng cách cho trang...<br />
          Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.<br />
          Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.
        </p>
      </div>
    </div>
  );
}

export default ScrollToSection;