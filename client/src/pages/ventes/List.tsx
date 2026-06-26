import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Vente = {
  id_vente: number;
  numero_vente: string;
  client_nom: string;
  utilisateur_nom: string;
  date_vente: string;
  mode_paiement: string;
  total_ttc: number;
  statut: string;
};

export default function VentesList() {
  const { data, loading, error, remove } = useCrudList<Vente>('/ventes');

  return (
    <div className="page">
      <PageHeader title="Ventes" subtitle="Historique des transactions" createTo="/ventes/creer" createLabel="Nouvelle vente" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_vente"
          editPath={(id) => `/ventes/${id}/editer`}
          onDelete={(id) => remove(id, 'cette vente')}
          columns={[
            { key: 'numero_vente', label: 'N° Vente' },
            { key: 'date_vente', label: 'Date', render: (r) => r.date_vente ? new Date(String(r.date_vente)).toLocaleString('fr-FR') : '—' },
            { key: 'client_nom', label: 'Client', render: (r) => String(r.client_nom || '—') },
            { key: 'mode_paiement', label: 'Paiement' },
            { key: 'total_ttc', label: 'Total TTC', align: 'right', render: (r) => `${Number(r.total_ttc).toFixed(2)} DT` },
            { key: 'statut', label: 'Statut', render: (r) => <StatusBadge value={r.statut} /> }
          ]}
        />
      )}
    </div>
  );
}
