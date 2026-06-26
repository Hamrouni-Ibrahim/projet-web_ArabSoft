import React from 'react';

type Props = {
  value: string | number | boolean | null | undefined;
  type?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
};

export default function StatusBadge({ value, type = 'neutral' }: Props) {
  if (value === null || value === undefined) return <span className="badge badge-neutral">—</span>;

  if (typeof value === 'boolean' || value === 0 || value === 1) {
    const active = value === true || value === 1;
    return (
      <span className={`badge ${active ? 'badge-success' : 'badge-danger'}`}>
        {active ? 'Actif' : 'Inactif'}
      </span>
    );
  }

  const str = String(value);
  const autoType =
    ['VALIDEE', 'VALIDE', 'CONFIRME'].includes(str) ? 'success'
    : ['BROUILLON', 'EN_ATTENTE'].includes(str) ? 'warning'
    : ['ANNULEE', 'ANNULE'].includes(str) ? 'danger'
    : type;

  return <span className={`badge badge-${autoType}`}>{str.replace(/_/g, ' ')}</span>;
}
