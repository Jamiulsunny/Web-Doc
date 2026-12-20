import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../../store/useGameStore';

export const AuthPage: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const setAuth = useGameStore((s) => s.setAuth);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isRegister ? { username, email, password } : { email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      setAuth(data.token, data.user);
      navigate('/profile');
    } catch {
      setError('Cannot connect to backend server.');
    }
  };

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <div className="glass-panel rounded-xl p-8">
        <h1 className="font-display text-3xl font-bold text-white">{isRegister ? 'Create Pilot Account' : 'Sign In'}</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {isRegister && (
            <input
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full rounded-lg border border-[#26344D] bg-[#070B18] px-4 py-2.5 text-white outline-none focus:border-[#00E5FF]"
            />
          )}
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-lg border border-[#26344D] bg-[#070B18] px-4 py-2.5 text-white outline-none focus:border-[#00E5FF]"
          />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-lg border border-[#26344D] bg-[#070B18] px-4 py-2.5 text-white outline-none focus:border-[#00E5FF]"
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" className="w-full rounded-lg bg-[#00E5FF] py-2.5 font-semibold text-[#070B18] hover:bg-[#38BDF8]">
            {isRegister ? 'Register' : 'Sign In'}
          </button>
        </form>
        <button
          onClick={() => setIsRegister(!isRegister)}
          className="mt-4 w-full text-center text-sm text-[#38BDF8] hover:underline"
        >
          {isRegister ? 'Already have an account? Sign In' : 'Need a pilot account? Register'}
        </button>
      </div>
    </div>
  );
};
