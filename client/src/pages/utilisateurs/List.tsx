import React from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { useCrudList } from '../../hooks/useCrudList';

type Utilisateur = { id_utilisateur: number; nom_complet: string; nom_utilisateur: string; libelle_role: string; email: string; actif: number };

export default function UtilisateursList() {
  const { data, loading, error, remove } = useCrudList<Utilisateur>('/utilisateurs');

  return (
    <div className="page">
      <PageHeader title="Utilisateurs" subtitle="Comptes et accès au système" createTo="/utilisateurs/creer" />
      {error && <Alert type="error" message={error} />}
      {loading ? <div className="loading">Chargement...</div> : (
        <DataTable
          data={data}
          idKey="id_utilisateur"
          editPath={(id) => `/utilisateurs/${id}/editer`}
          onDelete={(id) => remove(id, 'cet utilisateur')}
          columns={[
            { key: 'nom_complet', label: 'Nom' },
            { key: 'nom_utilisateur', label: 'Identifiant' },
            { key: 'libelle_role', label: 'Rôle' },
            { key: 'email', label: 'Email' },
            { key: 'actif', label: 'Statut', render: (r) => <StatusBadge value={r.actif} /> }
          ]}
        />
      )}
    </div>
  );
}
