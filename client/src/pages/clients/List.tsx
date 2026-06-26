import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Client = { id_client: number; nom_complet: string; telephone: string; email: string; actif: number };

export default function ClientsList() {
  const { data, loading, error, remove } = useCrudList<Client>('/clients');

  return (
    <div className="page">
      <PageHeader title="Clients" subtitle="Base clients de la supérette" createTo="/clients/creer" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_client"
          editPath={(id) => `/clients/${id}/editer`}
          onDelete={(id) => remove(id, 'ce client')}
          columns={[
            { key: 'nom_complet', label: 'Nom complet' },
            { key: 'telephone', label: 'Téléphone' },
            { key: 'email', label: 'Email' },
            { key: 'actif', label: 'Statut', render: (r) => <StatusBadge value={r.actif} /> }
          ]}
        />
      )}
    </div>
  );
}
