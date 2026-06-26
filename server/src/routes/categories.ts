import { Router } from 'express';
import { execute, query, queryOne, getFriendlyErrorMessage } from '../utils/dbHelpers.js';

export const categoriesRouter = Router();

categoriesRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT id_categorie, libelle_categorie, description_categorie, actif, cree_le, mis_a_jour_le
      FROM categories ORDER BY libelle_categorie
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

categoriesRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_categorie, libelle_categorie, description_categorie, actif FROM categories WHERE id_categorie = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Catégorie introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

categoriesRouter.post('/', async (req, res) => {
  const { libelle_categorie, description_categorie, actif = 1 } = req.body;
  try {
    await execute(
      `INSERT INTO categories (libelle_categorie, description_categorie, actif) VALUES (:libelle_categorie, :description_categorie, :actif)`,
      { libelle_categorie, description_categorie: description_categorie ?? null, actif }
    );
    res.status(201).json({ message: 'Catégorie créée' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});

categoriesRouter.put('/:id', async (req, res) => {
  const { libelle_categorie, description_categorie, actif } = req.body;
  try {
    await execute(
      `UPDATE categories SET libelle_categorie = :libelle_categorie, description_categorie = :description_categorie,
       actif = :actif, mis_a_jour_le = SYSTIMESTAMP WHERE id_categorie = :id`,
      { libelle_categorie, description_categorie: description_categorie ?? null, actif, id: Number(req.params.id) }
    );
    res.json({ message: 'Catégorie mise à jour' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});

categoriesRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM categories WHERE id_categorie = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Catégorie supprimée' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});
