import { useState } from 'react';
import { api } from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const nav = useNavigate();
  const { setAuth } = useAuth();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const passOk = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/.test(password);
    if (!passOk) { setError('Password must include at least one uppercase and one special char'); return; }
    if (name.length < 20 || name.length > 60) { setError('Name must be 20-60 chars'); return; }
    try {
      const { data } = await api.post('/auth/signup', { name, email, password });
      setAuth(data.access_token, data.role);
      nav('/stores');
    } catch (e: any) { setError(e.response?.data?.message || 'Signup failed'); }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Signup (Normal User)</h2>
      <form onSubmit={submit} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
        <input placeholder="Full Name (20-60)" value={name} onChange={e=>setName(e.target.value)} minLength={20} maxLength={60} required />
        <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Password (8-16, 1 uppercase & special)" type="password" minLength={8} maxLength={16} value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Create Account</button>
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </form>
    </div>
  );
}