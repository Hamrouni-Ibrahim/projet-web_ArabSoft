import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Achat = {
  id_achat: number;
  numero_achat: string;
  nom_fournisseur: string;
  date_achat: string;
  total_ttc: number;
  statut: string;
};

export default function AchatsList() {
  const { data, loading, error, remove } = useCrudList<Achat>('/achats');

  return (
    <div className="page">
      <PageHeader title="Achats" subtitle="Commandes fournisseurs" createTo="/achats/creer" createLabel="Nouvel achat" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_achat"
          editPath={(id) => `/achats/${id}/editer`}
          onDelete={(id) => remove(id, 'cet achat')}
          columns={[
            { key: 'numero_achat', label: 'N° Achat' },
            { key: 'date_achat', label: 'Date', render: (r) => r.date_achat ? new Date(String(r.date_achat)).toLocaleString('fr-FR') : '—' },
            { key: 'nom_fournisseur', label: 'Fournisseur' },
            { key: 'total_ttc', label: 'Total TTC', align: 'right', render: (r) => `${Number(r.total_ttc).toFixed(2)} DT` },
            { key: 'statut', label: 'Statut', render: (r) => <StatusBadge value={r.statut} /> }
          ]}
        />
      )}
    </div>
  );
}
