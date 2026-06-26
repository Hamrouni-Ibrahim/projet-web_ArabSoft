import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Paiement = {
  id_paiement: number;
  numero_vente: string;
  mode_paiement: string;
  montant: number;
  statut: string;
  cree_le: string;
};

export default function PaiementsList() {
  const { data, loading, error, remove } = useCrudList<Paiement>('/paiements');

  return (
    <div className="page">
      <PageHeader title="Paiements" subtitle="Suivi des encaissements" createTo="/paiements/creer" createLabel="Nouveau paiement" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_paiement"
          editPath={(id) => `/paiements/${id}/editer`}
          onDelete={(id) => remove(id, 'ce paiement')}
          columns={[
            { key: 'numero_vente', label: 'N° Vente' },
            { key: 'cree_le', label: 'Date', render: (r) => r.cree_le ? new Date(String(r.cree_le)).toLocaleString('fr-FR') : '—' },
            { key: 'mode_paiement', label: 'Mode' },
            { key: 'montant', label: 'Montant', align: 'right', render: (r) => `${Number(r.montant).toFixed(2)} DT` },
            { key: 'statut', label: 'Statut', render: (r) => <StatusBadge value={r.statut} /> }
          ]}
        />
      )}
    </div>
  );
}
