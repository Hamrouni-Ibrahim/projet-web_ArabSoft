import { Router } from 'express';
import { execute, query, queryOne } from '../utils/dbHelpers.js';

export const fournisseursRouter = Router();

fournisseursRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT id_fournisseur, nom_fournisseur, contact, telephone, email, adresse, actif, cree_le
      FROM fournisseurs ORDER BY nom_fournisseur
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

fournisseursRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_fournisseur, nom_fournisseur, contact, telephone, email, adresse, actif
       FROM fournisseurs WHERE id_fournisseur = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Fournisseur introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

fournisseursRouter.post('/', async (req, res) => {
  const { nom_fournisseur, contact, telephone, email, adresse, actif = 1 } = req.body;
  try {
    await execute(
      `INSERT INTO fournisseurs (nom_fournisseur, contact, telephone, email, adresse, actif)
       VALUES (:nom_fournisseur, :contact, :telephone, :email, :adresse, :actif)`,
      { nom_fournisseur, contact: contact ?? null, telephone: telephone ?? null, email: email ?? null, adresse: adresse ?? null, actif }
    );
    res.status(201).json({ message: 'Fournisseur créé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la création' });
  }
});

fournisseursRouter.put('/:id', async (req, res) => {
  const { nom_fournisseur, contact, telephone, email, adresse, actif } = req.body;
  try {
    await execute(
      `UPDATE fournisseurs SET nom_fournisseur = :nom_fournisseur, contact = :contact, telephone = :telephone,
       email = :email, adresse = :adresse, actif = :actif, mis_a_jour_le = SYSTIMESTAMP WHERE id_fournisseur = :id`,
      { nom_fournisseur, contact: contact ?? null, telephone: telephone ?? null, email: email ?? null, adresse: adresse ?? null, actif, id: Number(req.params.id) }
    );
    res.json({ message: 'Fournisseur mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

fournisseursRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM fournisseurs WHERE id_fournisseur = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Fournisseur supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});
