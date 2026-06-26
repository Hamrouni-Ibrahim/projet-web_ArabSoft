import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

export default function FournisseursForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, setState] = useState({ nom_fournisseur: '', contact: '', telephone: '', email: '', adresse: '', actif: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) fetchOne<typeof state>('/fournisseurs', id).then(setState).catch(() => setError('Chargement impossible'));
  }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await updateItem('/fournisseurs', id, state);
      else await createItem('/fournisseurs', state);
      navigate('/fournisseurs');
    } catch { setError('Erreur lors de l\'enregistrement.'); }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier le fournisseur' : 'Nouveau fournisseur'} onSubmit={save} onCancel={() => navigate('/fournisseurs')} loading={loading} error={error}>
      <FormField label="Nom" required>
        <input value={state.nom_fournisseur} onChange={(e) => setState({ ...state, nom_fournisseur: e.target.value })} required />
      </FormField>
      <FormField label="Contact">
        <input value={state.contact ?? ''} onChange={(e) => setState({ ...state, contact: e.target.value })} />
      </FormField>
      <FormField label="Téléphone">
        <input value={state.telephone ?? ''} onChange={(e) => setState({ ...state, telephone: e.target.value })} />
      </FormField>
      <FormField label="Email">
        <input type="email" value={state.email ?? ''} onChange={(e) => setState({ ...state, email: e.target.value })} />
      </FormField>
      <FormField label="Adresse" span={2}>
        <textarea value={state.adresse ?? ''} onChange={(e) => setState({ ...state, adresse: e.target.value })} rows={2} />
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
