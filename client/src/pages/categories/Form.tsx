import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

export default function CategoriesForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, setState] = useState({ libelle_categorie: '', description_categorie: '', actif: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) fetchOne<typeof state>('/categories', id).then(setState).catch(() => setError('Chargement impossible'));
  }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await updateItem('/categories', id, state);
      else await createItem('/categories', state);
      navigate('/categories');
    } catch { setError('Erreur lors de l\'enregistrement.'); }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier la catégorie' : 'Nouvelle catégorie'} onSubmit={save} onCancel={() => navigate('/categories')} loading={loading} error={error}>
      <FormField label="Libellé" required>
        <input value={state.libelle_categorie} onChange={(e) => setState({ ...state, libelle_categorie: e.target.value })} required />
      </FormField>
      <FormField label="Description" span={2}>
        <textarea value={state.description_categorie ?? ''} onChange={(e) => setState({ ...state, description_categorie: e.target.value })} rows={3} />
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
