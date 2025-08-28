import { useReducer, useState } from 'react';
import './LoginForm.css';

type State = {
  loading: boolean;
  success: boolean;
  error: boolean;
};

type Action =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS' }
  | { type: 'LOGIN_ERROR' };

const initialState: State = {
  loading: false,
  success: false,
  error: false,
};

function loginReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOGIN_START':
      return { loading: true, success: false, error: false };
    case 'LOGIN_SUCCESS':
      return { loading: false, success: true, error: false };
    case 'LOGIN_ERROR':
      return { loading: false, success: false, error: true };
    default:
      return state;
  }
}

function LoginForm() {
  const [state, dispatch] = useReducer(loginReducer, initialState);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    dispatch({ type: 'LOGIN_START' });
    setTimeout(() => {
      if (username === 'Viet2k6' && password === '01102006') {
        dispatch({ type: 'LOGIN_SUCCESS' });
      } else {
        dispatch({ type: 'LOGIN_ERROR' });
      }
    }, 1500);
  };

  return (
    <div className="login-container">
      <h2 className="login-title">👤 Đăng nhập</h2>
      <div className="form-group">
        <label>Tên người dùng</label><br />
        <input
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Nhập tên..."
        />
      </div>

      <div className="form-group">
        <label>Mật khẩu</label><br />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Nhập mật khẩu..."
        />
      </div>
      <button
        onClick={handleLogin}
        disabled={state.loading}
        className="login-button"
      >
        Đăng nhập
      </button>

      <div className="status-message">
        {state.loading && <p>⏳ Đang đăng nhập...</p>}
        {state.success && <p className="success">✅ Đăng nhập thành công!</p>}
        {state.error && <p className="error">❌ Sai tên hoặc mật khẩu!</p>}
      </div>
    </div>
  );
}

export default LoginForm;