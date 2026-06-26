import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Produit = {
  id_produit: number;
  code_produit: string;
  libelle_produit: string;
  libelle_categorie: string;
  prix_vente: number;
  stock_actuel: number;
  seuil_alerte: number;
  actif: number;
};

export default function ProduitsList() {
  const { data, loading, error, remove } = useCrudList<Produit>('/produits');

  return (
    <div className="page">
      <PageHeader title="Produits" subtitle="Catalogue et gestion des stocks" createTo="/produits/creer" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_produit"
          editPath={(id) => `/produits/${id}/editer`}
          onDelete={(id) => remove(id, 'ce produit')}
          columns={[
            { key: 'code_produit', label: 'Code' },
            { key: 'libelle_produit', label: 'Libellé' },
            { key: 'libelle_categorie', label: 'Catégorie' },
            { key: 'prix_vente', label: 'Prix vente', align: 'right', render: (r) => `${Number(r.prix_vente).toFixed(2)} DT` },
            { key: 'stock_actuel', label: 'Stock', align: 'right', render: (r) => {
              const stock = Number(r.stock_actuel);
              const seuil = Number(r.seuil_alerte);
              const low = stock <= seuil;
              return <span className={low ? 'text-warning' : ''}>{stock.toFixed(0)}</span>;
            }},
            { key: 'actif', label: 'Statut', render: (r) => <StatusBadge value={r.actif} /> }
          ]}
        />
      )}
    </div>
  );
}
