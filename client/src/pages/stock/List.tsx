import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type StockMouvement = {
  id_mouvement_stock: number;
  type_mouvement: string;
  libelle_produit: string;
  quantite: number;
  prix_unitaire: number;
  reference_document: string;
  cree_le: string;
};

export default function StockList() {
  const { data, loading, error, remove } = useCrudList<StockMouvement>('/stock');

  return (
    <div className="page">
      <PageHeader title="Mouvements de stock" subtitle="Entrées, sorties et ajustements" createTo="/stock/creer" createLabel="Nouveau mouvement" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_mouvement_stock"
          editPath={(id) => `/stock/${id}/editer`}
          onDelete={(id) => remove(id, 'ce mouvement')}
          columns={[
            { key: 'cree_le', label: 'Date', render: (r) => r.cree_le ? new Date(String(r.cree_le)).toLocaleString('fr-FR') : '—' },
            { key: 'type_mouvement', label: 'Type', render: (r) => <StatusBadge value={r.type_mouvement} type="info" /> },
            { key: 'libelle_produit', label: 'Produit' },
            { key: 'quantite', label: 'Quantité', align: 'right' },
            { key: 'prix_unitaire', label: 'Prix unit.', align: 'right', render: (r) => r.prix_unitaire ? `${Number(r.prix_unitaire).toFixed(2)} DT` : '—' },
            { key: 'reference_document', label: 'Référence' }
          ]}
        />
      )}
    </div>
  );
}
