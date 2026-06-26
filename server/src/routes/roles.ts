import { Router } from 'express';
import { execute, query, queryOne } from '../utils/dbHelpers.js';

export const rolesRouter = Router();

rolesRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`SELECT id_role, code_role, libelle_role FROM roles ORDER BY id_role`);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

rolesRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_role, code_role, libelle_role FROM roles WHERE id_role = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Rôle introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

rolesRouter.post('/', async (req, res) => {
  const { code_role, libelle_role } = req.body;
  try {
    await execute(
      `INSERT INTO roles (code_role, libelle_role) VALUES (:code_role, :libelle_role)`,
      { code_role, libelle_role }
    );
    res.status(201).json({ message: 'Rôle créé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la création' });
  }
});

rolesRouter.put('/:id', async (req, res) => {
  const { code_role, libelle_role } = req.body;
  try {
    await execute(
      `UPDATE roles SET code_role = :code_role, libelle_role = :libelle_role WHERE id_role = :id`,
      { code_role, libelle_role, id: Number(req.params.id) }
    );
    res.json({ message: 'Rôle mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

rolesRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM roles WHERE id_role = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Rôle supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});
