import { useState } from 'react';
import { api } from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setAuth } = useAuth();
  const nav = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setAuth(data.access_token, data.role);
      if (data.role === 'ADMIN') nav('/admin');
      else if (data.role === 'STORE_OWNER') nav('/owner');
      else nav('/stores');
    } catch (e: any) { setError(e.response?.data?.message || 'Login failed'); }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
        <input placeholder="Email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" required minLength={8} maxLength={16} value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Login</button>
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </form>
      <p>No account? <Link to="/signup">Signup</Link></p>
    </div>
  );
}