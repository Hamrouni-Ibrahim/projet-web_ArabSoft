import React from 'react';
import { Link } from 'react-router-dom';

type Props = {
  title: string;
  subtitle?: string;
  createTo?: string;
  createLabel?: string;
};

export default function PageHeader({ title, subtitle, createTo, createLabel = 'Créer' }: Props) {
  return (
    <div className="page-header">
      <div>
        <h2 className="page-title">{title}</h2>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {createTo && (
        <Link className="btn btn-primary" to={createTo}>
          + {createLabel}
        </Link>
      )}
    </div>
  );
}
