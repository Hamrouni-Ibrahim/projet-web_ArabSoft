import { Router } from 'express';
import { execute, query, queryOne, withConnection } from '../utils/dbHelpers.js';
import oracledb from 'oracledb';

export const ventesRouter = Router();

ventesRouter.get('/', async (_req, res) => {
  try {
    const data = await query(`
      SELECT v.id_vente, v.numero_vente, v.id_client, v.id_utilisateur, v.date_vente,
             v.mode_paiement, v.total_ht, v.total_tva, v.total_ttc, v.statut, v.commentaire,
             c.nom_complet AS client_nom, u.nom_complet AS utilisateur_nom
      FROM ventes v
      LEFT JOIN clients c ON c.id_client = v.id_client
      JOIN utilisateurs u ON u.id_utilisateur = v.id_utilisateur
      ORDER BY v.date_vente DESC
    `);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

ventesRouter.get('/:id', async (req, res) => {
  try {
    const vente = await queryOne(
      `SELECT id_vente, numero_vente, id_client, id_utilisateur, date_vente, mode_paiement,
              total_ht, total_tva, total_ttc, statut, commentaire
       FROM ventes WHERE id_vente = :id`,
      { id: Number(req.params.id) }
    );
    if (!vente) return res.status(404).json({ error: 'Vente introuvable' });

    const lignes = await query(
      `SELECT vl.id_vente_ligne, vl.id_produit, vl.quantite, vl.prix_unitaire, vl.taux_tva, vl.montant_ligne,
              p.libelle_produit, p.code_produit
       FROM vente_lignes vl
       JOIN produits p ON p.id_produit = vl.id_produit
       WHERE vl.id_vente = :id`,
      { id: Number(req.params.id) }
    );

    res.json({ ...vente, lignes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur base de données' });
  }
});

ventesRouter.post('/', async (req, res) => {
  const {
    numero_vente, id_client, id_utilisateur, mode_paiement = 'ESPECES',
    statut = 'VALIDEE', commentaire, lignes = []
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
        `INSERT INTO ventes (numero_vente, id_client, id_utilisateur, mode_paiement, total_ht, total_tva, total_ttc, statut, commentaire)
         VALUES (:numero_vente, :id_client, :id_utilisateur, :mode_paiement, :total_ht, :total_tva, :total_ttc, :statut, :commentaire)`,
        {
          numero_vente, id_client: id_client ?? null, id_utilisateur, mode_paiement,
          total_ht: totalHt, total_tva: totalTva, total_ttc: totalTtc,
          statut, commentaire: commentaire ?? null
        },
        { autoCommit: false }
      );

      const venteResult = await conn.execute<{ ID_VENTE: number }>(
        `SELECT id_vente FROM ventes WHERE numero_vente = :numero_vente`,
        { numero_vente },
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
      );
      const idVente = venteResult.rows?.[0]?.ID_VENTE;
      if (!idVente) throw new Error('Vente non créée');

      for (const ligne of lignes) {
        const montant = Number(ligne.quantite) * Number(ligne.prix_unitaire);
        await conn.execute(
          `INSERT INTO vente_lignes (id_vente, id_produit, quantite, prix_unitaire, taux_tva, montant_ligne)
           VALUES (:id_vente, :id_produit, :quantite, :prix_unitaire, :taux_tva, :montant_ligne)`,
          {
            id_vente: idVente, id_produit: ligne.id_produit,
            quantite: ligne.quantite, prix_unitaire: ligne.prix_unitaire,
            taux_tva: ligne.taux_tva ?? 0, montant_ligne: montant
          },
          { autoCommit: false }
        );

        if (statut === 'VALIDEE') {
          await conn.execute(
            `INSERT INTO stock_mouvements (id_produit, type_mouvement, quantite, prix_unitaire, reference_document, cree_par)
             VALUES (:id_produit, 'SORTIE', :quantite, :prix_unitaire, :ref, :cree_par)`,
            {
              id_produit: ligne.id_produit, quantite: ligne.quantite,
              prix_unitaire: ligne.prix_unitaire,
              ref: numero_vente, cree_par: id_utilisateur
            },
            { autoCommit: false }
          );
        }
      }

      await conn.commit();
    });

    res.status(201).json({ message: 'Vente créée' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la création de la vente' });
  }
});

ventesRouter.put('/:id', async (req, res) => {
  const { numero_vente, id_client, mode_paiement, statut, commentaire } = req.body;
  try {
    await execute(
      `UPDATE ventes SET numero_vente = :numero_vente, id_client = :id_client, mode_paiement = :mode_paiement,
       statut = :statut, commentaire = :commentaire WHERE id_vente = :id`,
      {
        numero_vente, id_client: id_client ?? null, mode_paiement, statut,
        commentaire: commentaire ?? null, id: Number(req.params.id)
      }
    );
    res.json({ message: 'Vente mise à jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

ventesRouter.delete('/:id', async (req, res) => {
  try {
    await execute(`DELETE FROM ventes WHERE id_vente = :id`, { id: Number(req.params.id) });
    res.json({ message: 'Vente supprimée' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});
