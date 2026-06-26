import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchList, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

type Produit = { id_produit: number; libelle_produit: string; code_produit: string };

export default function StockForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produits, setProduits] = useState<Produit[]>([]);
  const [state, setState] = useState({
    id_produit: 0, type_mouvement: 'ENTREE', quantite: 1,
    prix_unitaire: 0, reference_document: '', commentaire: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchList<Produit>('/produits').then(setProduits).catch(() => {});
    if (id) fetchOne<typeof state>('/stock', id).then(setState).catch(() => setError('Chargement impossible'));
  }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await updateItem('/stock', id, state);
      else await createItem('/stock', state);
      navigate('/stock');
    } catch { setError('Erreur lors de l\'enregistrement.'); }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier le mouvement' : 'Nouveau mouvement de stock'} onSubmit={save} onCancel={() => navigate('/stock')} loading={loading} error={error}>
      <FormField label="Produit" required>
        <select value={state.id_produit} onChange={(e) => setState({ ...state, id_produit: Number(e.target.value) })} required>
          <option value={0}>Sélectionner...</option>
          {produits.map((p) => <option key={p.id_produit} value={p.id_produit}>{p.code_produit} — {p.libelle_produit}</option>)}
        </select>
      </FormField>
      <FormField label="Type de mouvement" required>
        <select value={state.type_mouvement} onChange={(e) => setState({ ...state, type_mouvement: e.target.value })}>
          <option value="ENTREE">Entrée</option>
          <option value="SORTIE">Sortie</option>
          <option value="AJUSTEMENT">Ajustement</option>
        </select>
      </FormField>
      <FormField label="Quantité" required>
        <input type="number" step="0.001" min="0.001" value={state.quantite} onChange={(e) => setState({ ...state, quantite: Number(e.target.value) })} required />
      </FormField>
      <FormField label="Prix unitaire">
        <input type="number" step="0.01" value={state.prix_unitaire} onChange={(e) => setState({ ...state, prix_unitaire: Number(e.target.value) })} />
      </FormField>
      <FormField label="Référence document">
        <input value={state.reference_document ?? ''} onChange={(e) => setState({ ...state, reference_document: e.target.value })} />
      </FormField>
      <FormField label="Commentaire" span={2}>
        <textarea value={state.commentaire ?? ''} onChange={(e) => setState({ ...state, commentaire: e.target.value })} rows={2} />
      </FormField>
    </FormCard>
  );
}
