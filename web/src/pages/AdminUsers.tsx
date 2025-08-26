import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import DataTable from '../components/DataTable';

export default function AdminUsers() {
  const [rows, setRows] = useState<any[]>([]);
  const [q, setQ] = useState({ name: '', email: '', address: '', role: '' });

  useEffect(() => { fetch(); }, []);
  const fetch = async () => {
    const { data } = await api.get('/admin/users', { params: { ...q, role: q.role || undefined } });
    setRows(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Users</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input placeholder="Name" value={q.name} onChange={e=>setQ({ ...q, name: e.target.value })} />
        <input placeholder="Email" value={q.email} onChange={e=>setQ({ ...q, email: e.target.value })} />
        <input placeholder="Address (for owners)" value={q.address} onChange={e=>setQ({ ...q, address: e.target.value })} />
        <select value={q.role} onChange={e=>setQ({ ...q, role: e.target.value })}>
          <option value="">All Roles</option>
          <option value="ADMIN">ADMIN</option>
          <option value="USER">USER</option>
          <option value="STORE_OWNER">STORE_OWNER</option>
        </select>
        <button onClick={fetch}>Apply Filters</button>
      </div>
      <DataTable rows={rows} columns={[
        { key: 'name', label: 'Name', sortable: true },
        { key: 'email', label: 'Email', sortable: true },
        { key: 'role', label: 'Role' },
        { key: 'address', label: 'Address' },
        { key: 'rating', label: 'Rating' },
      ]} />
    </div>
  );
}