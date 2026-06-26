import { Router } from 'express';
import { execute, query, queryOne, getFriendlyErrorMessage } from '../utils/dbHelpers.js';

export const produitsRouter = Router();

produitsRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT p.id_produit, p.id_categorie, p.code_produit, p.libelle_produit, p.description_produit,
             p.unite_mesure, p.prix_achat, p.prix_vente, p.taux_tva, p.seuil_alerte, p.actif,
             c.libelle_categorie,
             NVL(s.stock_actuel, 0) AS stock_actuel
      FROM produits p
      JOIN categories c ON c.id_categorie = p.id_categorie
      LEFT JOIN (
        SELECT id_produit,
          SUM(CASE WHEN type_mouvement = 'ENTREE' THEN quantite
                   WHEN type_mouvement = 'SORTIE' THEN -quantite
                   ELSE quantite END) AS stock_actuel
        FROM stock_mouvements
        GROUP BY id_produit
      ) s ON s.id_produit = p.id_produit
      ORDER BY p.libelle_produit
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

produitsRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_produit, id_categorie, code_produit, libelle_produit, description_produit,
              unite_mesure, prix_achat, prix_vente, taux_tva, seuil_alerte, actif
       FROM produits WHERE id_produit = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Produit introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

produitsRouter.post('/', async (req, res) => {
  const {
    id_categorie, code_produit, libelle_produit, description_produit,
    unite_mesure = 'piece', prix_achat = 0, prix_vente, taux_tva = 0, seuil_alerte = 0, actif = 1
  } = req.body;

  if (!id_categorie || Number(id_categorie) <= 0) {
    return res.status(400).json({ error: 'Veuillez sélectionner une catégorie valide.' });
  }
  if (!code_produit?.trim() || !libelle_produit?.trim()) {
    return res.status(400).json({ error: 'Le code et le libellé sont obligatoires.' });
  }
  if (prix_vente === undefined || Number.isNaN(Number(prix_vente))) {
    return res.status(400).json({ error: 'Le prix de vente est obligatoire.' });
  }

  try {
    await execute(
      `INSERT INTO produits (id_categorie, code_produit, libelle_produit, description_produit,
        unite_mesure, prix_achat, prix_vente, taux_tva, seuil_alerte, actif)
       VALUES (:id_categorie, :code_produit, :libelle_produit, :description_produit,
        :unite_mesure, :prix_achat, :prix_vente, :taux_tva, :seuil_alerte, :actif)`,
      {
        id_categorie, code_produit, libelle_produit,
        description_produit: description_produit ?? null,
        unite_mesure, prix_achat, prix_vente, taux_tva, seuil_alerte, actif
      }
    );
    res.status(201).json({ message: 'Produit créé' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});

produitsRouter.put('/:id', async (req, res) => {
  const {
    id_categorie, code_produit, libelle_produit, description_produit,
    unite_mesure, prix_achat, prix_vente, taux_tva, seuil_alerte, actif
  } = req.body;

  if (!id_categorie || Number(id_categorie) <= 0) {
    return res.status(400).json({ error: 'Veuillez sélectionner une catégorie valide.' });
  }
  if (!code_produit?.trim() || !libelle_produit?.trim()) {
    return res.status(400).json({ error: 'Le code et le libellé sont obligatoires.' });
  }

  try {
    await execute(
      `UPDATE produits SET id_categorie = :id_categorie, code_produit = :code_produit,
       libelle_produit = :libelle_produit, description_produit = :description_produit,
       unite_mesure = :unite_mesure, prix_achat = :prix_achat, prix_vente = :prix_vente,
       taux_tva = :taux_tva, seuil_alerte = :seuil_alerte, actif = :actif, mis_a_jour_le = SYSTIMESTAMP
       WHERE id_produit = :id`,
      {
        id_categorie, code_produit, libelle_produit,
        description_produit: description_produit ?? null,
        unite_mesure, prix_achat, prix_vente, taux_tva, seuil_alerte, actif,
        id: Number(req.params.id)
      }
    );
    res.json({ message: 'Produit mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});

produitsRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM produits WHERE id_produit = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Produit supprimé' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});
