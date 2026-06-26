import { Router } from 'express';
import { execute, query, queryOne, withConnection } from '../utils/dbHelpers.js';
import oracledb from 'oracledb';

export const achatsRouter = Router();

achatsRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT a.id_achat, a.numero_achat, a.id_fournisseur, a.id_utilisateur, a.date_achat,
             a.total_ht, a.total_tva, a.total_ttc, a.statut, a.commentaire,
             f.nom_fournisseur, u.nom_complet AS utilisateur_nom
      FROM achats a
      JOIN fournisseurs f ON f.id_fournisseur = a.id_fournisseur
      JOIN utilisateurs u ON u.id_utilisateur = a.id_utilisateur
      ORDER BY a.date_achat DESC
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

achatsRouter.get('/:id', async (req, res) => {
  try {
    const achat = await queryOne(
      `SELECT id_achat, numero_achat, id_fournisseur, id_utilisateur, date_achat,
              total_ht, total_tva, total_ttc, statut, commentaire
       FROM achats WHERE id_achat = :id`,
      { id: Number(req.params.id) }
    );
    if (!achat) return res.status(404).json({ error: 'Achat introuvable' });

    const lignes = await query(
      `SELECT al.id_achat_ligne, al.id_produit, al.quantite, al.prix_unitaire, al.taux_tva, al.montant_ligne,
              p.libelle_produit, p.code_produit
       FROM achat_lignes al
       JOIN produits p ON p.id_produit = al.id_produit
       WHERE al.id_achat = :id`,
      { id: Number(req.params.id) }
    );

    res.json({ ...achat, lignes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

achatsRouter.post('/', async (req, res) => {
  const {
    numero_achat, id_fournisseur, id_utilisateur, statut = 'VALIDE', commentaire, lignes = []
  } = req.body;

  try {
    await withConnection(async (conn) => {
      let totalHt = 0;
      let totalTva = 0;

      for (const ligne of lignes) {
        const montant = Number(ligne.quantite) * Number(ligne.prix_unitaire);
        const tva = montant * (Number(ligne.taux_tva) / 100);
        totalHt += montant;
        totalTva += tva;
      }
      const totalTtc = totalHt + totalTva;

      await conn.execute(
        `INSERT INTO achats (numero_achat, id_fournisseur, id_utilisateur, total_ht, total_tva, total_ttc, statut, commentaire)
         VALUES (:numero_achat, :id_fournisseur, :id_utilisateur, :total_ht, :total_tva, :total_ttc, :statut, :commentaire)`,
        {
          numero_achat, id_fournisseur, id_utilisateur,
          total_ht: totalHt, total_tva: totalTva, total_ttc: totalTtc,
          statut, commentaire: commentaire ?? null
        },
        { autoCommit: false }
      );

      const achatResult = await conn.execute<{ ID_ACHAT: number }>(
        `SELECT id_achat FROM achats WHERE numero_achat = :numero_achat`,
        { numero_achat },
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
      );
      const idAchat = achatResult.rows?.[0]?.ID_ACHAT;
      if (!idAchat) throw new Error('Achat non créé');

      for (const ligne of lignes) {
        const montant = Number(ligne.quantite) * Number(ligne.prix_unitaire);
        await conn.execute(
          `INSERT INTO achat_lignes (id_achat, id_produit, quantite, prix_unitaire, taux_tva, montant_ligne)
           VALUES (:id_achat, :id_produit, :quantite, :prix_unitaire, :taux_tva, :montant_ligne)`,
          {
            id_achat: idAchat, id_produit: ligne.id_produit,
            quantite: ligne.quantite, prix_unitaire: ligne.prix_unitaire,
            taux_tva: ligne.taux_tva ?? 0, montant_ligne: montant
          },
          { autoCommit: false }
        );

        if (statut === 'VALIDE') {
          await conn.execute(
            `INSERT INTO stock_mouvements (id_produit, type_mouvement, quantite, prix_unitaire, reference_document, cree_par)
             VALUES (:id_produit, 'ENTREE', :quantite, :prix_unitaire, :ref, :cree_par)`,
            {
              id_produit: ligne.id_produit, quantite: ligne.quantite,
              prix_unitaire: ligne.prix_unitaire,
              ref: numero_achat, cree_par: id_utilisateur
            },
            { autoCommit: false }
          );
        }
      }

      await conn.commit();
    });

    res.status(201).json({ message: 'Achat créé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la création de l\'achat' });
  }
});

achatsRouter.put('/:id', async (req, res) => {
  const { numero_achat, id_fournisseur, statut, commentaire } = req.body;
  try {
    await execute(
      `UPDATE achats SET numero_achat = :numero_achat, id_fournisseur = :id_fournisseur,
       statut = :statut, commentaire = :commentaire WHERE id_achat = :id`,
      {
        numero_achat, id_fournisseur, statut,
        commentaire: commentaire ?? null, id: Number(req.params.id)
      }
    );
    res.json({ message: 'Achat mis à jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

achatsRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM achats WHERE id_achat = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Achat supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});
