import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function NavBar() {
  const { role, clear } = useAuth();
  const nav = useNavigate();
  return (
    <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #ddd' }}>
      <Link to="/">Home</Link>
      {role === 'ADMIN' && (<>
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/stores">Stores</Link>
      </>)}
      {role === 'USER' && <Link to="/stores">Stores</Link>}
      {role === 'STORE_OWNER' && <Link to="/owner">Owner</Link>}
      <span style={{ flex: 1 }} />
      <button onClick={() => { clear(); nav('/login'); }}>Logout</button>
    </nav>
  );
}