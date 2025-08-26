import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import DataTable from '../components/DataTable';
import RatingStars from '../components/RatingStars';

export default function UserStores() {
  const [rows, setRows] = useState<any[]>([]);
  const [filters, setFilters] = useState({ name: '', address: '' });

  const fetch = async () => {
    const { data } = await api.get('/stores', { params: filters });
    setRows(data);
  };
  useEffect(() => { fetch(); }, []);

  const rate = async (storeId: number, score: number) => {
    await api.post(`/ratings/${storeId}`, { score });
    fetch();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Browse Stores</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input placeholder="Store Name" value={filters.name} onChange={e=>setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Address" value={filters.address} onChange={e=>setFilters({ ...filters, address: e.target.value })} />
        <button onClick={fetch}>Search</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Store</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Address</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Overall</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Your Rating</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r:any) => (
            <tr key={r.id}>
              <td style={{ padding: 8 }}>{r.name}</td>
              <td style={{ padding: 8 }}>{r.address}</td>
              <td style={{ padding: 8 }}><RatingStars value={r.overallRating} /></td>
              <td style={{ padding: 8 }}>{r.myRating ?? '-'}</td>
              <td style={{ padding: 8 }}>
                {[1,2,3,4,5].map(s => (
                  <button key={s} onClick={() => rate(r.id, s)} style={{ marginRight: 4 }}>{s}</button>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}