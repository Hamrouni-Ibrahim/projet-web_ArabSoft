import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

export default function RolesForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, setState] = useState({ code_role: '', libelle_role: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) fetchOne<{ code_role: string; libelle_role: string }>('/roles', id).then(setState).catch(() => setError('Chargement impossible'));
  }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (id) await updateItem('/roles', id, state);
      else await createItem('/roles', state);
      navigate('/roles');
    } catch {
      setError('Erreur lors de l\'enregistrement.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <FormCard title={id ? 'Modifier le rôle' : 'Nouveau rôle'} onSubmit={save} onCancel={() => navigate('/roles')} loading={loading} error={error}>
      <FormField label="Code" required>
        <input value={state.code_role} onChange={(e) => setState({ ...state, code_role: e.target.value })} required />
      </FormField>
      <FormField label="Libellé" required>
        <input value={state.libelle_role} onChange={(e) => setState({ ...state, libelle_role: e.target.value })} required />
      </FormField>
    </FormCard>
  );
}
