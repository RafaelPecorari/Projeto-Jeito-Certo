// components/LoginForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de login aqui
    console.log('Login attempt:', formData);
    router.push('/dashboard'); // Redireciona para o dashboard
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-xl p-6">
      <label className="block mb-4">
        <span className="text-gray-700">Email</span>
        <input
          type="email"
          name="email"
          placeholder="mail@email.com"
          value={formData.email}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          required
        />
      </label>

      <label className="block mb-4">
        <span className="text-gray-700">Senha</span>
        <input
          type="password"
          name="password"
          placeholder="Senha"
          value={formData.password}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          required
        />
      </label>

      <div className="flex justify-between items-center text-sm mb-4">
        <a href="/esqueciminhasenha" className="text-blue-600 hover:underline">
          Esqueceu sua senha?
        </a>
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
      >
        LogIn
      </button>

      <p className="text-center text-sm mt-4">
        <a href="/register" className="text-blue-600 hover:underline">
          Crie sua conta aqui!
        </a>
      </p>
    </form>
  );
}