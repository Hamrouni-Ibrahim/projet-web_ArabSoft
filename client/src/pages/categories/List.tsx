import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Categorie = { id_categorie: number; libelle_categorie: string; description_categorie: string; actif: number };

export default function CategoriesList() {
  const { data, loading, error, remove } = useCrudList<Categorie>('/categories');

  return (
    <div className="page">
      <PageHeader title="Catégories" subtitle="Organisation du catalogue produits" createTo="/categories/creer" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_categorie"
          editPath={(id) => `/categories/${id}/editer`}
          onDelete={(id) => remove(id, 'cette catégorie')}
          columns={[
            { key: 'libelle_categorie', label: 'Libellé' },
            { key: 'description_categorie', label: 'Description' },
            { key: 'actif', label: 'Statut', render: (r) => <StatusBadge value={r.actif} /> }
          ]}
        />
      )}
    </div>
  );
}
