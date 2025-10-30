import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/login', { password })
      .then(res => {
        if (res.data.success) {
          navigate('/admin/dashboard');
        } else {
          alert('Sai mật khẩu');
        }
      });
  };

  return (
    <div>
      <h1>Đăng nhập quản trị</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Mật khẩu:
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
};

export default LoginPage;
