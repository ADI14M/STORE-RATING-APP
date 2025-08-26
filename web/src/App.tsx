import { Link } from 'react-router-dom';
import NavBar from './components/NavBar';

export default function App() {
  return (
    <div>
      <NavBar />
      <div style={{ padding: 20 }}>
        <h1>Store Ratings</h1>
        <p>Welcome. Use the navigation to access your dashboard.</p>
        <ul>
          <li><Link to="/login">Login</Link> | <Link to="/signup">Signup (Users)</Link></li>
          <li><Link to="/admin">Admin Dashboard</Link></li>
          <li><Link to="/stores">Browse Stores (User)</Link></li>
          <li><Link to="/owner">Owner Dashboard</Link></li>
        </ul>
      </div>
    </div>
  );
}