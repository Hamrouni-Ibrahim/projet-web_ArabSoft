import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Fournisseur = { id_fournisseur: number; nom_fournisseur: string; contact: string; telephone: string; email: string; actif: number };

export default function FournisseursList() {
  const { data, loading, error, remove } = useCrudList<Fournisseur>('/fournisseurs');

  return (
    <div className="page">
      <PageHeader title="Fournisseurs" subtitle="Partenaires et approvisionnement" createTo="/fournisseurs/creer" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_fournisseur"
          editPath={(id) => `/fournisseurs/${id}/editer`}
          onDelete={(id) => remove(id, 'ce fournisseur')}
          columns={[
            { key: 'nom_fournisseur', label: 'Nom' },
            { key: 'contact', label: 'Contact' },
            { key: 'telephone', label: 'Téléphone' },
            { key: 'email', label: 'Email' },
            { key: 'actif', label: 'Statut', render: (r) => <StatusBadge value={r.actif} /> }
          ]}
        />
      )}
    </div>
  );
}
