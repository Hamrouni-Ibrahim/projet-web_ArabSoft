import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchList, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

type Client = { id_client: number; nom_complet: string };
type Utilisateur = { id_utilisateur: number; nom_complet: string };
type Produit = { id_produit: number; libelle_produit: string; prix_vente: number; taux_tva: number };

type Ligne = { id_produit: number; quantite: number; prix_unitaire: number; taux_tva: number };

export default function VentesForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);
  const [utilisateurs, setUtilisateurs] = useState<Utilisateur[]>([]);
  const [produits, setProduits] = useState<Produit[]>([]);
  const [state, setState] = useState({
    numero_vente: `V-${Date.now()}`, id_client: 0, id_utilisateur: 0,
    mode_paiement: 'ESPECES', statut: 'VALIDEE', commentaire: ''
  });
  const [lignes, setLignes] = useState<Ligne[]>([{ id_produit: 0, quantite: 1, prix_unitaire: 0, taux_tva: 0 }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      fetchList<Client>('/clients'),
      fetchList<Utilisateur>('/utilisateurs'),
      fetchList<Produit>('/produits')
    ]).then(([c, u, p]) => { setClients(c); setUtilisateurs(u); setProduits(p); }).catch(() => {});

    if (id) {
      fetchOne<{ numero_vente: string; id_client: number; id_utilisateur: number; mode_paiement: string; statut: string; commentaire: string; lignes: Ligne[] }>('/ventes', id)
        .then((d) => {
          setState({ numero_vente: d.numero_vente, id_client: d.id_client ?? 0, id_utilisateur: d.id_utilisateur, mode_paiement: d.mode_paiement, statut: d.statut, commentaire: d.commentaire ?? '' });
          if (d.lignes?.length) setLignes(d.lignes);
        })
        .catch(() => setError('Chargement impossible'));
    }
  }, [id]);

  function addLigne() {
    setLignes([...lignes, { id_produit: 0, quantite: 1, prix_unitaire: 0, taux_tva: 0 }]);
  }

  function updateLigne(i: number, field: keyof Ligne, value: number) {
    const next = [...lignes];
    next[i] = { ...next[i], [field]: value };
    if (field === 'id_produit') {
      const p = produits.find((x) => x.id_produit === value);
      if (p) { next[i].prix_unitaire = Number(p.prix_vente); next[i].taux_tva = Number(p.taux_tva); }
    }
    setLignes(next);
  }

  function removeLigne(i: number) {
    if (lignes.length > 1) setLignes(lignes.filter((_, idx) => idx !== i));
  }

  const totalTtc = lignes.reduce((sum, l) => {
    const ht = l.quantite * l.prix_unitaire;
    return sum + ht + ht * (l.taux_tva / 100);
  }, 0);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await updateItem('/ventes', id, state);
      else await createItem('/ventes', { ...state, id_client: state.id_client || null, lignes: lignes.filter((l) => l.id_produit > 0) });
      navigate('/ventes');
    } catch { setError('Erreur lors de l\'enregistrement.'); }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier la vente' : 'Nouvelle vente'} onSubmit={save} onCancel={() => navigate('/ventes')} loading={loading} error={error}>
      <FormField label="N° Vente" required>
        <input value={state.numero_vente} onChange={(e) => setState({ ...state, numero_vente: e.target.value })} required disabled={!!id} />
      </FormField>
      <FormField label="Client">
        <select value={state.id_client} onChange={(e) => setState({ ...state, id_client: Number(e.target.value) })}>
          <option value={0}>Client comptant</option>
          {clients.map((c) => <option key={c.id_client} value={c.id_client}>{c.nom_complet}</option>)}
        </select>
      </FormField>
      <FormField label="Caissier" required>
        <select value={state.id_utilisateur} onChange={(e) => setState({ ...state, id_utilisateur: Number(e.target.value) })} required disabled={!!id}>
          <option value={0}>Sélectionner...</option>
          {utilisateurs.map((u) => <option key={u.id_utilisateur} value={u.id_utilisateur}>{u.nom_complet}</option>)}
        </select>
      </FormField>
      <FormField label="Mode de paiement">
        <select value={state.mode_paiement} onChange={(e) => setState({ ...state, mode_paiement: e.target.value })}>
          <option value="ESPECES">Espèces</option>
          <option value="CARTE">Carte</option>
          <option value="VIREMENT">Virement</option>
          <option value="MOBILE">Mobile</option>
        </select>
      </FormField>
      <FormField label="Statut">
        <select value={state.statut} onChange={(e) => setState({ ...state, statut: e.target.value })}>
          <option value="BROUILLON">Brouillon</option>
          <option value="VALIDEE">Validée</option>
          <option value="ANNULEE">Annulée</option>
        </select>
      </FormField>

      <div className="lignes-section span-2">
        <div className="lignes-header">
          <h3>Lignes de vente</h3>
          {!id && <button type="button" className="btn btn-ghost btn-sm" onClick={addLigne}>+ Ajouter ligne</button>}
        </div>
        {lignes.map((ligne, i) => (
          <div key={i} className="ligne-row">
            <select value={ligne.id_produit} onChange={(e) => updateLigne(i, 'id_produit', Number(e.target.value))} disabled={!!id}>
              <option value={0}>Produit...</option>
              {produits.map((p) => <option key={p.id_produit} value={p.id_produit}>{p.libelle_produit}</option>)}
            </select>
            <input type="number" min="0.001" step="0.001" value={ligne.quantite} onChange={(e) => updateLigne(i, 'quantite', Number(e.target.value))} disabled={!!id} />
            <input type="number" step="0.01" value={ligne.prix_unitaire} onChange={(e) => updateLigne(i, 'prix_unitaire', Number(e.target.value))} disabled={!!id} />
            <span className="ligne-total">{(ligne.quantite * ligne.prix_unitaire * (1 + ligne.taux_tva / 100)).toFixed(2)} DT</span>
            {!id && lignes.length > 1 && <button type="button" className="btn btn-danger btn-sm" onClick={() => removeLigne(i)}>×</button>}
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
