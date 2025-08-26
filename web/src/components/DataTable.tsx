import { useMemo, useState } from 'react';

type Column<T> = { key: keyof T; label: string; sortable?: boolean };

export default function DataTable<T extends object>({ rows, columns }: { rows: T[]; columns: Column<T>[] }) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [dir, setDir] = useState<'asc'|'desc'>('asc');

  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a: any, b: any) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === bv) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return (""+av).localeCompare(""+bv) * (dir === 'asc' ? 1 : -1);
    });
  }, [rows, sortKey, dir]);

  const toggleSort = (key: keyof T) => {
    if (sortKey === key) setDir(dir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setDir('asc'); }
  };

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {columns.map(c => (
            <th key={String(c.key)} onClick={() => c.sortable && toggleSort(c.key)} style={{ cursor: c.sortable ? 'pointer' : 'default', borderBottom: '1px solid #ddd', textAlign: 'left', padding: 8 }}>
              {c.label}{sortKey === c.key ? (dir === 'asc' ? ' ▲' : ' ▼') : ''}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((r, i) => (
          <tr key={i}>
            {columns.map(c => (
              <td key={String(c.key)} style={{ padding: 8, borderBottom: '1px solid #f0f0f0' }}>{(r as any)[c.key] as any}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}