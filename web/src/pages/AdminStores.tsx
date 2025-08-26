import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import DataTable from '../components/DataTable';

export default function AdminStores() {
  const [rows, setRows] = useState<any[]>([]);
  const [q, setQ] = useState({ name: '', email: '', address: '' });

  useEffect(() => { fetch(); }, []);
  const fetch = async () => {
    const { data } = await api.get('/admin/stores', { params: q });
    setRows(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Stores</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input placeholder="Name" value={q.name} onChange={e=>setQ({ ...q, name: e.target.value })} />
        <input placeholder="Owner Email" value={q.email} onChange={e=>setQ({ ...q, email: e.target.value })} />
        <input placeholder="Address" value={q.address} onChange={e=>setQ({ ...q, address: e.target.value })} />
        <button onClick={fetch}>Search</button>
      </div>
      <DataTable rows={rows} columns={[
        { key: 'name', label: 'Store Name', sortable: true },
        { key: 'address', label: 'Address' },
        { key: 'ownerEmail', label: 'Owner Email', sortable: true },
        { key: 'rating', label: 'Overall Rating' },
      ]} />
    </div>
  );
}