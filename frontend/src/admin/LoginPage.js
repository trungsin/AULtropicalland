import React, { useState } from 'react';

const LoginPage = () => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for handling login will go here
    console.log('Password:', password);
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
