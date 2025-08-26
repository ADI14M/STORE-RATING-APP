import { useEffect, useState } from 'react';
import { api } from '../api/axios';

export default function OwnerDashboard() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { api.get('/ratings/owner/dashboard').then(r => setData(r.data)); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Owner Dashboard</h2>
      {data?.store ? (
        <>
          <p><strong>Store:</strong> {data.store.name}</p>
          <p><strong>Average Rating:</strong> {data.average}</p>
          <h3>Raters</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Name</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Email</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Score</th>
              </tr>
            </thead>
            <tbody>
              {data.raters.map((r:any) => (
                <tr key={r.userId}>
                  <td style={{ padding: 8 }}>{r.name}</td>
                  <td style={{ padding: 8 }}>{r.email}</td>
                  <td style={{ padding: 8 }}>{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : <p>No store assigned yet.</p>}
    </div>
  );
}