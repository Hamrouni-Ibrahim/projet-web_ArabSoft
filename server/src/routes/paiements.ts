import { Router } from 'express';
import { execute, query, queryOne } from '../utils/dbHelpers.js';

export const paiementsRouter = Router();

paiementsRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT p.id_paiement, p.id_vente, p.mode_paiement, p.montant, p.reference_paiement,
             p.statut, p.cree_le, v.numero_vente
      FROM paiements p
      JOIN ventes v ON v.id_vente = p.id_vente
      ORDER BY p.cree_le DESC
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

paiementsRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_paiement, id_vente, mode_paiement, montant, reference_paiement, statut
       FROM paiements WHERE id_paiement = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Paiement introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

paiementsRouter.post('/', async (req, res) => {
  const { id_vente, mode_paiement, montant, reference_paiement, statut = 'CONFIRME' } = req.body;
  try {
    await execute(
      `INSERT INTO paiements (id_vente, mode_paiement, montant, reference_paiement, statut)
       VALUES (:id_vente, :mode_paiement, :montant, :reference_paiement, :statut)`,
      {
        id_vente, mode_paiement, montant,
        reference_paiement: reference_paiement ?? null, statut
      }
    );
    res.status(201).json({ message: 'Paiement créé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la création' });
  }
});

paiementsRouter.put('/:id', async (req, res) => {
  const { id_vente, mode_paiement, montant, reference_paiement, statut } = req.body;
  try {
    await execute(
      `UPDATE paiements SET id_vente = :id_vente, mode_paiement = :mode_paiement, montant = :montant,
       reference_paiement = :reference_paiement, statut = :statut WHERE id_paiement = :id`,
      {
        id_vente, mode_paiement, montant,
        reference_paiement: reference_paiement ?? null, statut,
        id: Number(req.params.id)
      }
    );
    res.json({ message: 'Paiement mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

paiementsRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM paiements WHERE id_paiement = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Paiement supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});
