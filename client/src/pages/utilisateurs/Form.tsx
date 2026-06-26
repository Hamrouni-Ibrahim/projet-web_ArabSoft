import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchList, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

type Role = { id_role: number; libelle_role: string };

export default function UtilisateursForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [roles, setRoles] = useState<Role[]>([]);
  const [state, setState] = useState({
    id_role: 0, nom_complet: '', nom_utilisateur: '', mot_de_passe: '', email: '', telephone: '', actif: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchList<Role>('/roles').then(setRoles).catch(() => {});
    if (id) fetchOne<typeof state>('/utilisateurs', id).then((d) => setState({ ...d, mot_de_passe: '' })).catch(() => setError('Chargement impossible'));
  }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...state };
      if (id && !payload.mot_de_passe) delete (payload as { mot_de_passe?: string }).mot_de_passe;
      if (id) await updateItem('/utilisateurs', id, payload);
      else await createItem('/utilisateurs', payload);
      navigate('/utilisateurs');
    } catch { setError('Erreur lors de l\'enregistrement.'); }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'} onSubmit={save} onCancel={() => navigate('/utilisateurs')} loading={loading} error={error}>
      <FormField label="Nom complet" required>
        <input value={state.nom_complet} onChange={(e) => setState({ ...state, nom_complet: e.target.value })} required />
      </FormField>
      <FormField label="Identifiant" required>
        <input value={state.nom_utilisateur} onChange={(e) => setState({ ...state, nom_utilisateur: e.target.value })} required />
      </FormField>
      <FormField label={id ? 'Nouveau mot de passe (optionnel)' : 'Mot de passe'} required={!id}>
        <input type="password" value={state.mot_de_passe} onChange={(e) => setState({ ...state, mot_de_passe: e.target.value })} required={!id} />
      </FormField>
      <FormField label="Rôle" required>
        <select value={state.id_role} onChange={(e) => setState({ ...state, id_role: Number(e.target.value) })} required>
          <option value={0}>Sélectionner...</option>
          {roles.map((r) => <option key={r.id_role} value={r.id_role}>{r.libelle_role}</option>)}
        </select>
      </FormField>
      <FormField label="Email">
        <input type="email" value={state.email ?? ''} onChange={(e) => setState({ ...state, email: e.target.value })} />
      </FormField>
      <FormField label="Téléphone">
        <input value={state.telephone ?? ''} onChange={(e) => setState({ ...state, telephone: e.target.value })} />
      </FormField>
      <FormField label="Statut">
        <select value={state.actif} onChange={(e) => setState({ ...state, actif: Number(e.target.value) })}>
          <option value={1}>Actif</option>
          <option value={0}>Inactif</option>
        </select>
      </FormField>
    </FormCard>
  );
}
