import { useState } from 'react';
import './Ex04.css';

function RegistrationForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const nameError = nameTouched && fullName.trim() === '';
  const emailError = emailTouched && (!email.includes('@') || !email.includes('.') || email.trim() === '');
  const isFormValid = !nameError && !emailError && fullName.trim() !== '' && email.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      alert('Gửi thành công!');
      setFullName('');
      setEmail('');
      setNameTouched(false);
      setEmailTouched(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">📝 Đăng ký thông tin</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Họ tên</label><br />
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={() => setNameTouched(true)}
            placeholder="Nhập họ tên..."
          />
          {nameError && <span className="error">Trường này là bắt buộc</span>}
        </div>

        <div className="form-group">
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setEmailTouched(true)}
            placeholder="example@gmail.com"
          />
          {emailError && <span className="error">Email không hợp lệ</span>}
        </div>
        <button type="submit" disabled={!isFormValid} className="submit-button">
          Gửi
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;