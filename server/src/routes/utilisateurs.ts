import { createHash } from 'crypto';
import { Router } from 'express';
import { execute, query, queryOne, getFriendlyErrorMessage } from '../utils/dbHelpers.js';

export const utilisateursRouter = Router();

function hashPassword(password: string) {
  return createHash('sha256').update(password).digest('hex');
}

utilisateursRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT u.id_utilisateur, u.id_role, u.nom_complet, u.nom_utilisateur, u.email, u.telephone, u.actif, u.cree_le,
             r.libelle_role
      FROM utilisateurs u
      JOIN roles r ON r.id_role = u.id_role
      ORDER BY u.nom_complet
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

utilisateursRouter.get('/:id', async (req, res) => {
  try {
    const row = await queryOne(
      `SELECT id_utilisateur, id_role, nom_complet, nom_utilisateur, email, telephone, actif
       FROM utilisateurs WHERE id_utilisateur = :id`,
      { id: Number(req.params.id) }
    );
    if (!row) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

utilisateursRouter.post('/', async (req, res) => {
  const { id_role, nom_complet, nom_utilisateur, mot_de_passe, email, telephone, actif = 1 } = req.body;
  try {
    await execute(
      `INSERT INTO utilisateurs (id_role, nom_complet, nom_utilisateur, mot_de_passe_hash, email, telephone, actif)
       VALUES (:id_role, :nom_complet, :nom_utilisateur, :mot_de_passe_hash, :email, :telephone, :actif)`,
      {
        id_role,
        nom_complet,
        nom_utilisateur,
        mot_de_passe_hash: hashPassword(mot_de_passe || 'changeme'),
        email: email ?? null,
        telephone: telephone ?? null,
        actif
      }
    );
    res.status(201).json({ message: 'Utilisateur créé' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});

utilisateursRouter.put('/:id', async (req, res) => {
  const { id_role, nom_complet, nom_utilisateur, mot_de_passe, email, telephone, actif } = req.body;
  try {
    if (mot_de_passe) {
      await execute(
        `UPDATE utilisateurs SET id_role = :id_role, nom_complet = :nom_complet, nom_utilisateur = :nom_utilisateur,
         mot_de_passe_hash = :mot_de_passe_hash, email = :email, telephone = :telephone, actif = :actif,
         mis_a_jour_le = SYSTIMESTAMP WHERE id_utilisateur = :id`,
        {
          id_role, nom_complet, nom_utilisateur,
          mot_de_passe_hash: hashPassword(mot_de_passe),
          email: email ?? null, telephone: telephone ?? null, actif,
          id: Number(req.params.id)
        }
      );
    } else {
      await execute(
        `UPDATE utilisateurs SET id_role = :id_role, nom_complet = :nom_complet, nom_utilisateur = :nom_utilisateur,
         email = :email, telephone = :telephone, actif = :actif, mis_a_jour_le = SYSTIMESTAMP WHERE id_utilisateur = :id`,
        { id_role, nom_complet, nom_utilisateur, email: email ?? null, telephone: telephone ?? null, actif, id: Number(req.params.id) }
      );
    }
    res.json({ message: 'Utilisateur mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});

utilisateursRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM utilisateurs WHERE id_utilisateur = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: getFriendlyErrorMessage(err) });
  }
});
