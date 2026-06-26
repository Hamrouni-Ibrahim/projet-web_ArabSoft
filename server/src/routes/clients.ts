import { Router } from 'express';
import { execute, query, queryOne } from '../utils/dbHelpers.js';

export const clientsRouter = Router();

clientsRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT id_client, nom_complet, telephone, email, adresse, actif, cree_le
      FROM clients ORDER BY nom_complet
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

clientsRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_client, nom_complet, telephone, email, adresse, actif FROM clients WHERE id_client = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Client introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

clientsRouter.post('/', async (req, res) => {
  const { nom_complet, telephone, email, adresse, actif = 1 } = req.body;
  try {
    await execute(
      `INSERT INTO clients (nom_complet, telephone, email, adresse, actif)
       VALUES (:nom_complet, :telephone, :email, :adresse, :actif)`,
      { nom_complet, telephone: telephone ?? null, email: email ?? null, adresse: adresse ?? null, actif }
    );
    res.status(201).json({ message: 'Client créé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la création' });
  }
});

clientsRouter.put('/:id', async (req, res) => {
  const { nom_complet, telephone, email, adresse, actif } = req.body;
  try {
    await execute(
      `UPDATE clients SET nom_complet = :nom_complet, telephone = :telephone, email = :email,
       adresse = :adresse, actif = :actif, mis_a_jour_le = SYSTIMESTAMP WHERE id_client = :id`,
      { nom_complet, telephone: telephone ?? null, email: email ?? null, adresse: adresse ?? null, actif, id: Number(req.params.id) }
    );
    res.json({ message: 'Client mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

clientsRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM clients WHERE id_client = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Client supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});
