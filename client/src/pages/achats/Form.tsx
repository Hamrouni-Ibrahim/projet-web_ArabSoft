import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchList, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

type Fournisseur = { id_fournisseur: number; nom_fournisseur: string };
type Utilisateur = { id_utilisateur: number; nom_complet: string };
type Produit = { id_produit: number; libelle_produit: string; prix_achat: number; taux_tva: number };
type Ligne = { id_produit: number; quantite: number; prix_unitaire: number; taux_tva: number };

export default function AchatsForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fournisseurs, setFournisseurs] = useState<Fournisseur[]>([]);
  const [utilisateurs, setUtilisateurs] = useState<Utilisateur[]>([]);
  const [produits, setProduits] = useState<Produit[]>([]);
  const [state, setState] = useState({
    numero_achat: `A-${Date.now()}`, id_fournisseur: 0, id_utilisateur: 0, statut: 'VALIDE', commentaire: ''
  });
  const [lignes, setLignes] = useState<Ligne[]>([{ id_produit: 0, quantite: 1, prix_unitaire: 0, taux_tva: 0 }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      fetchList<Fournisseur>('/fournisseurs'),
      fetchList<Utilisateur>('/utilisateurs'),
      fetchList<Produit>('/produits')
    ]).then(([f, u, p]) => { setFournisseurs(f); setUtilisateurs(u); setProduits(p); }).catch(() => {});

    if (id) {
      fetchOne<typeof state & { lignes: Ligne[] }>('/achats', id)
        .then((d) => {
          setState({ numero_achat: d.numero_achat, id_fournisseur: d.id_fournisseur, id_utilisateur: d.id_utilisateur, statut: d.statut, commentaire: d.commentaire ?? '' });
          if (d.lignes?.length) setLignes(d.lignes);
        })
        .catch(() => setError('Chargement impossible'));
    }
  }, [id]);

  function addLigne() { setLignes([...lignes, { id_produit: 0, quantite: 1, prix_unitaire: 0, taux_tva: 0 }]); }

  function updateLigne(i: number, field: keyof Ligne, value: number) {
    const next = [...lignes];
    next[i] = { ...next[i], [field]: value };
    if (field === 'id_produit') {
      const p = produits.find((x) => x.id_produit === value);
      if (p) { next[i].prix_unitaire = Number(p.prix_achat); next[i].taux_tva = Number(p.taux_tva); }
    }
    setLignes(next);
  }

  const totalTtc = lignes.reduce((sum, l) => {
    const ht = l.quantite * l.prix_unitaire;
    return sum + ht + ht * (l.taux_tva / 100);
  }, 0);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await updateItem('/achats', id, state);
      else await createItem('/achats', { ...state, lignes: lignes.filter((l) => l.id_produit > 0) });
      navigate('/achats');
    } catch { setError('Erreur lors de l\'enregistrement.'); }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier l\'achat' : 'Nouvel achat'} onSubmit={save} onCancel={() => navigate('/achats')} loading={loading} error={error}>
      <FormField label="N° Achat" required>
        <input value={state.numero_achat} onChange={(e) => setState({ ...state, numero_achat: e.target.value })} required disabled={!!id} />
      </FormField>
      <FormField label="Fournisseur" required>
        <select value={state.id_fournisseur} onChange={(e) => setState({ ...state, id_fournisseur: Number(e.target.value) })} required disabled={!!id}>
          <option value={0}>Sélectionner...</option>
          {fournisseurs.map((f) => <option key={f.id_fournisseur} value={f.id_fournisseur}>{f.nom_fournisseur}</option>)}
        </select>
      </FormField>
      <FormField label="Responsable" required>
        <select value={state.id_utilisateur} onChange={(e) => setState({ ...state, id_utilisateur: Number(e.target.value) })} required disabled={!!id}>
          <option value={0}>Sélectionner...</option>
          {utilisateurs.map((u) => <option key={u.id_utilisateur} value={u.id_utilisateur}>{u.nom_complet}</option>)}
        </select>
      </FormField>
      <FormField label="Statut">
        <select value={state.statut} onChange={(e) => setState({ ...state, statut: e.target.value })}>
          <option value="BROUILLON">Brouillon</option>
          <option value="VALIDE">Validé</option>
          <option value="ANNULE">Annulé</option>
        </select>
      </FormField>

      <div className="lignes-section span-2">
        <div className="lignes-header">
          <h3>Lignes d'achat</h3>
          {!id && <button type="button" className="btn btn-ghost btn-sm" onClick={addLigne}>+ Ajouter ligne</button>}
        </div>
        {lignes.map((ligne, i) => (
          <div key={i} className="ligne-row">
            <select value={ligne.id_produit} onChange={(e) => updateLigne(i, 'id_produit', Number(e.target.value))} disabled={!!id}>
              <option value={0}>Produit...</option>
              {produits.map((p) => <option key={p.id_produit} value={p.id_produit}>{p.libelle_produit}</option>)}
            </select>
            <input type="number" min="0.001" value={ligne.quantite} onChange={(e) => updateLigne(i, 'quantite', Number(e.target.value))} disabled={!!id} />
            <input type="number" step="0.01" value={ligne.prix_unitaire} onChange={(e) => updateLigne(i, 'prix_unitaire', Number(e.target.value))} disabled={!!id} />
            <span className="ligne-total">{(ligne.quantite * ligne.prix_unitaire * (1 + ligne.taux_tva / 100)).toFixed(2)} DT</span>
          </div>
        ))}
        <div className="total-row">Total TTC : <strong>{totalTtc.toFixed(2)} DT</strong></div>
      </div>

      <FormField label="Commentaire" span={2}>
        <textarea value={state.commentaire} onChange={(e) => setState({ ...state, commentaire: e.target.value })} rows={2} />
      </FormField>
    </FormCard>
  );
}
