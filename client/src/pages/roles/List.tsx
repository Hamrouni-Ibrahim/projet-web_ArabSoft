import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Role = { id_role: number; code_role: string; libelle_role: string };

export default function RolesList() {
  const { data, loading, error, remove } = useCrudList<Role>('/roles');

  return (
    <div className="page">
      <PageHeader title="Rôles" subtitle="Gestion des rôles utilisateurs" createTo="/roles/creer" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_role"
          editPath={(id) => `/roles/${id}/editer`}
          onDelete={(id) => remove(id, 'ce rôle')}
          columns={[
            { key: 'code_role', label: 'Code' },
            { key: 'libelle_role', label: 'Libellé' }
          ]}
        />
      )}
    </div>
  );
}
