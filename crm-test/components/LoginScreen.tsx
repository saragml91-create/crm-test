
import React, { useState } from 'react';
import { USERS } from '../constants';

interface LoginScreenProps {
  onLogin: (username: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!username) {
      setError('يرجى اختيار اسم المستخدم');
      return;
    }
    if (password !== '123') {
      setError('كلمة المرور غير صحيحة');
      return;
    }
    setError('');
    onLogin(username);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="bg-white max-w-md mx-auto mt-12 p-8 rounded-xl shadow-xl">
      <h2 className="text-center text-3xl font-bold mb-6 text-[#2c3e50]">تسجيل الدخول</h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      <div className="mb-6">
        <label htmlFor="username" className="block mb-2 font-semibold text-gray-700">اسم المستخدم</label>
        <select
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498db]"
        >
          <option value="">اختر اسم المستخدم</option>
          {USERS.map(user => (
            <option key={user} value={user}>المستخدم {user.replace('rep', '')} ({user})</option>
          ))}
        </select>
      </div>
      <div className="mb-6">
        <label htmlFor="password" className="block mb-2 font-semibold text-gray-700">كلمة المرور</label>
        <input
          type="password"
          id="password"
          placeholder="أدخل كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498db]"
        />
      </div>
      <button
        onClick={handleLogin}
        className="w-full bg-[#3498db] text-white p-3 rounded-md font-semibold text-lg hover:bg-[#2980b9] transition-colors duration-300"
      >
        تسجيل الدخول
      </button>
    </div>
  );
};

export default LoginScreen;
