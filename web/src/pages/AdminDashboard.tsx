import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import NavBar from '../components/NavBar';

export default function AdminDashboard() {
  const [stats, setStats] = useState<{ totalUsers: number; totalStores: number; totalRatings: number } | null>(null);
  useEffect(() => { api.get('/admin/dashboard').then(r => setStats(r.data)); }, []);
  return (
    <div>
      <NavBar />
      <div style={{ padding: 20 }}>
        <h2>Admin Dashboard</h2>
        {stats && (
          <ul>
            <li>Total Users: {stats.totalUsers}</li>
            <li>Total Stores: {stats.totalStores}</li>
            <li>Total Ratings: {stats.totalRatings}</li>
          </ul>
        )}
      </div>
    </div>
  );
}