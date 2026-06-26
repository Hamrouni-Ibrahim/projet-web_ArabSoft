import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchList, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

type Categorie = { id_categorie: number; libelle_categorie: string };

export default function ProduitsForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Categorie[]>([]);
  const [state, setState] = useState({
    id_categorie: 0, code_produit: '', libelle_produit: '', description_produit: '',
    unite_mesure: 'piece', prix_achat: 0, prix_vente: 0, taux_tva: 0, seuil_alerte: 0, actif: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchList<Categorie>('/categories')
      .then((items) => {
        setCategories(items);
        setError(items.length === 0 ? 'Aucune catégorie disponible. Créez d’abord une catégorie.' : '');
        if (!id && items.length > 0) {
          setState((current) => current.id_categorie === 0 ? { ...current, id_categorie: items[0].id_categorie } : current);
        }
      })
      .catch(() => setError('Impossible de charger les catégories'));

    if (id) {
      fetchOne<typeof state>('/produits', id)
        .then((product) => setState((current) => ({ ...current, ...product })))
        .catch(() => setError('Chargement impossible'));
    }
  }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    if (!state.id_categorie || state.id_categorie <= 0) {
      setError('Veuillez sélectionner une catégorie valide.');
      setLoading(false);
      return;
    }
    try {
      if (id) await updateItem('/produits', id, state);
      else await createItem('/produits', state);
      navigate('/produits');
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Erreur lors de l\'enregistrement.');
    }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier le produit' : 'Nouveau produit'} onSubmit={save} onCancel={() => navigate('/produits')} loading={loading} error={error}>
      <FormField label="Code produit" required>
        <input value={state.code_produit} onChange={(e) => setState({ ...state, code_produit: e.target.value })} required />
      </FormField>
      <FormField label="Libellé" required>
        <input value={state.libelle_produit} onChange={(e) => setState({ ...state, libelle_produit: e.target.value })} required />
      </FormField>
      <FormField label="Catégorie" required>
        <select value={state.id_categorie} onChange={(e) => setState({ ...state, id_categorie: Number(e.target.value) })} required>
          <option value={0}>Sélectionner...</option>
          {categories.map((c) => <option key={c.id_categorie} value={c.id_categorie}>{c.libelle_categorie}</option>)}
        </select>
      </FormField>
      <FormField label="Unité de mesure">
        <select value={state.unite_mesure} onChange={(e) => setState({ ...state, unite_mesure: e.target.value })}>
          <option value="piece">Pièce</option>
          <option value="kg">Kilogramme</option>
          <option value="litre">Litre</option>
          <option value="paquet">Paquet</option>
        </select>
      </FormField>
      <FormField label="Prix d'achat">
        <input type="number" step="0.01" value={state.prix_achat} onChange={(e) => setState({ ...state, prix_achat: Number(e.target.value) })} />
      </FormField>
      <FormField label="Prix de vente" required>
        <input type="number" step="0.01" value={state.prix_vente} onChange={(e) => setState({ ...state, prix_vente: Number(e.target.value) })} required />
      </FormField>
      <FormField label="Taux TVA (%)">
        <input type="number" step="0.01" value={state.taux_tva} onChange={(e) => setState({ ...state, taux_tva: Number(e.target.value) })} />
      </FormField>
      <FormField label="Seuil d'alerte">
        <input type="number" step="0.01" value={state.seuil_alerte} onChange={(e) => setState({ ...state, seuil_alerte: Number(e.target.value) })} />
      </FormField>
      <FormField label="Description" span={2}>
        <textarea value={state.description_produit ?? ''} onChange={(e) => setState({ ...state, description_produit: e.target.value })} rows={3} />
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
