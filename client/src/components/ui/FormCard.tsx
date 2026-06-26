import React from 'react';

type Props = {
  title: string;
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  loading?: boolean;
  error?: string;
};

export default function FormCard({ title, children, onSubmit, onCancel, loading, error }: Props) {
  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h2 className="form-title">{title}</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-grid">{children}</div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Enregistrement...' : 'Enregistrer'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Annuler</button>
      </div>
    </form>
  );
}

export function FormField({
  label, children, required, span = 1
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  span?: 1 | 2;
}) {
  return (
    <label className={`form-field ${span === 2 ? 'span-2' : ''}`}>
      <span className="form-label">{label}{required && ' *'}</span>
      {children}
    </label>
  );
}
