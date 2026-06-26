import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchList, fetchOne, updateItem } from '../../api/client';
import FormCard, { FormField } from '../../components/ui/FormCard';

type Vente = { id_vente: number; numero_vente: string; total_ttc: number };

export default function PaiementsForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ventes, setVentes] = useState<Vente[]>([]);
  const [state, setState] = useState({
    id_vente: 0, mode_paiement: 'ESPECES', montant: 0, reference_paiement: '', statut: 'CONFIRME'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchList<Vente>('/ventes').then(setVentes).catch(() => {});
    if (id) fetchOne<typeof state>('/paiements', id).then(setState).catch(() => setError('Chargement impossible'));
  }, [id]);

  function onVenteChange(idVente: number) {
    const v = ventes.find((x) => x.id_vente === idVente);
    setState({ ...state, id_vente: idVente, montant: v ? Number(v.total_ttc) : 0 });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await updateItem('/paiements', id, state);
      else await createItem('/paiements', state);
      navigate('/paiements');
    } catch { setError('Erreur lors de l\'enregistrement.'); }
    finally { setLoading(false); }
  }

  return (
    <FormCard title={id ? 'Modifier le paiement' : 'Nouveau paiement'} onSubmit={save} onCancel={() => navigate('/paiements')} loading={loading} error={error}>
      <FormField label="Vente" required>
        <select value={state.id_vente} onChange={(e) => onVenteChange(Number(e.target.value))} required>
          <option value={0}>Sélectionner...</option>
          {ventes.map((v) => <option key={v.id_vente} value={v.id_vente}>{v.numero_vente} — {Number(v.total_ttc).toFixed(2)} DT</option>)}
        </select>
      </FormField>
      <FormField label="Mode de paiement" required>
        <select value={state.mode_paiement} onChange={(e) => setState({ ...state, mode_paiement: e.target.value })}>
          <option value="ESPECES">Espèces</option>
          <option value="CARTE">Carte</option>
          <option value="VIREMENT">Virement</option>
          <option value="MOBILE">Mobile</option>
        </select>
      </FormField>
      <FormField label="Montant" required>
        <input type="number" step="0.01" min="0.01" value={state.montant} onChange={(e) => setState({ ...state, montant: Number(e.target.value) })} required />
      </FormField>
      <FormField label="Référence">
        <input value={state.reference_paiement ?? ''} onChange={(e) => setState({ ...state, reference_paiement: e.target.value })} />
      </FormField>
      <FormField label="Statut">
        <select value={state.statut} onChange={(e) => setState({ ...state, statut: e.target.value })}>
          <option value="EN_ATTENTE">En attente</option>
          <option value="CONFIRME">Confirmé</option>
          <option value="ANNULE">Annulé</option>
        </select>
      </FormField>
    </FormCard>
  );
}
