import React from 'react';
import { Link } from 'react-router-dom';

export type Column<T> = {
  key: string;
  label: string;
  render?: (row: T) => React.ReactNode;
  align?: 'left' | 'right' | 'center';
};

type Props<T extends { [key: string]: unknown }> = {
  columns: Column<T>[];
  data: T[];
  idKey: string;
  editPath: (id: number | string) => string;
  onDelete?: (id: number | string) => void;
  emptyMessage?: string;
};

export default function DataTable<T extends { [key: string]: unknown }>({
  columns, data, idKey, editPath, onDelete, emptyMessage = 'Aucune donnée'
}: Props<T>) {
  if (!data.length) {
    return <div className="empty-state">{emptyMessage}</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={{ textAlign: col.align ?? 'left' }}>{col.label}</th>
            ))}
            <th style={{ width: 140 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const id = row[idKey] as number | string;
            return (
              <tr key={String(id)}>
                {columns.map((col) => (
                  <td key={col.key} style={{ textAlign: col.align ?? 'left' }}>
                    {col.render ? col.render(row) : String(row[col.key] ?? '—')}
                  </td>
                ))}
                <td>
                  <div className="row-actions">
                    <Link to={editPath(id)} className="btn btn-ghost btn-sm">Modifier</Link>
                    {onDelete && (
                      <button className="btn btn-danger btn-sm" onClick={() => onDelete(id)}>
                        Supprimer
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
