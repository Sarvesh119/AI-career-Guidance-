import React, { useState, useContext } from 'react';
import { login as apiLogin } from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiLogin({ email, password });
      login({ token: res.token, user: res.user });
      nav('/dashboard');
    } catch (err) {
      alert(err?.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-cardLight dark:bg-cardDark p-6 rounded shadow-soft dark:shadow-glow mt-10">
      <h2 className="text-2xl font-semibold mb-4 text-center">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-2 border rounded dark:bg-gray-700"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full p-2 border rounded dark:bg-gray-700"
        />
        <button className="w-full py-2 bg-brand text-white rounded hover:bg-brand-dark">
          Login
        </button>
      </form>
    </div>
  );
}
