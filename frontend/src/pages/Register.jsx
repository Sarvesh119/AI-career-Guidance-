import React, { useState } from 'react';
import { register as apiRegister } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await apiRegister(form);
      alert('Registered successfully! Please log in.');
      nav('/login');
    } catch (err) {
      alert(err?.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-cardLight dark:bg-cardDark p-6 rounded shadow-soft dark:shadow-glow mt-10">
      <h2 className="text-2xl font-semibold mb-4 text-center">Register</h2>
      <form onSubmit={submit} className="space-y-3">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
          className="w-full p-2 border rounded dark:bg-gray-700"
        />
        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          className="w-full p-2 border rounded dark:bg-gray-700"
        />
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Password"
          className="w-full p-2 border rounded dark:bg-gray-700"
        />
        <button className="w-full py-2 bg-brand text-white rounded hover:bg-brand-dark">
          Register
        </button>
      </form>
    </div>
  );
}
