import { Router } from 'express';
import { execute, query, queryOne } from '../utils/dbHelpers.js';

export const stockRouter = Router();

stockRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT sm.id_mouvement_stock, sm.id_produit, sm.type_mouvement, sm.quantite, sm.prix_unitaire,
             sm.reference_document, sm.commentaire, sm.cree_par, sm.cree_le,
             p.code_produit, p.libelle_produit, u.nom_complet AS cree_par_nom
      FROM stock_mouvements sm
      JOIN produits p ON p.id_produit = sm.id_produit
      LEFT JOIN utilisateurs u ON u.id_utilisateur = sm.cree_par
      ORDER BY sm.cree_le DESC
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

stockRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_mouvement_stock, id_produit, type_mouvement, quantite, prix_unitaire,
              reference_document, commentaire, cree_par
       FROM stock_mouvements WHERE id_mouvement_stock = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Mouvement introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

stockRouter.post('/', async (req, res) => {
  const { id_produit, type_mouvement, quantite, prix_unitaire, reference_document, commentaire, cree_par } = req.body;
  try {
    await execute(
      `INSERT INTO stock_mouvements (id_produit, type_mouvement, quantite, prix_unitaire, reference_document, commentaire, cree_par)
       VALUES (:id_produit, :type_mouvement, :quantite, :prix_unitaire, :reference_document, :commentaire, :cree_par)`,
      {
        id_produit, type_mouvement, quantite,
        prix_unitaire: prix_unitaire ?? null,
        reference_document: reference_document ?? null,
        commentaire: commentaire ?? null,
        cree_par: cree_par ?? null
      }
    );
    res.status(201).json({ message: 'Mouvement de stock créé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la création' });
  }
});

stockRouter.put('/:id', async (req, res) => {
  const { id_produit, type_mouvement, quantite, prix_unitaire, reference_document, commentaire, cree_par } = req.body;
  try {
    await execute(
      `UPDATE stock_mouvements SET id_produit = :id_produit, type_mouvement = :type_mouvement,
       quantite = :quantite, prix_unitaire = :prix_unitaire, reference_document = :reference_document,
       commentaire = :commentaire, cree_par = :cree_par WHERE id_mouvement_stock = :id`,
      {
        id_produit, type_mouvement, quantite,
        prix_unitaire: prix_unitaire ?? null,
        reference_document: reference_document ?? null,
        commentaire: commentaire ?? null,
        cree_par: cree_par ?? null,
        id: Number(req.params.id)
      }
    );
    res.json({ message: 'Mouvement mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

stockRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM stock_mouvements WHERE id_mouvement_stock = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Mouvement supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});
