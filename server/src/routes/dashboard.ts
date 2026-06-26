import { Router } from 'express';
import { queryOne } from '../utils/dbHelpers.js';

export const dashboardRouter = Router();

dashboardRouter.get('/stats', async (_req, res) => {
  try {
    const stats = await queryOne<{
      ventes_aujourdhui: number;
      total_produits: number;
      produits_alerte: number;
      total_clients: number;
      total_fournisseurs: number;
      total_ventes_mois: number;
      chiffre_affaires_mois: number;
    }>(`
      SELECT
        (SELECT COUNT(*) FROM ventes WHERE TRUNC(date_vente) = TRUNC(SYSDATE) AND statut = 'VALIDEE') AS ventes_aujourdhui,
        (SELECT COUNT(*) FROM produits WHERE actif = 1) AS total_produits,
        (SELECT COUNT(*) FROM (
          SELECT p.id_produit
          FROM produits p
          LEFT JOIN (
            SELECT id_produit,
              SUM(CASE WHEN type_mouvement = 'ENTREE' THEN quantite
                       WHEN type_mouvement = 'SORTIE' THEN -quantite
                       ELSE quantite END) AS stock_actuel
            FROM stock_mouvements
            GROUP BY id_produit
          ) s ON s.id_produit = p.id_produit
          WHERE p.actif = 1 AND NVL(s.stock_actuel, 0) <= p.seuil_alerte
        )) AS produits_alerte,
        (SELECT COUNT(*) FROM clients WHERE actif = 1) AS total_clients,
        (SELECT COUNT(*) FROM fournisseurs WHERE actif = 1) AS total_fournisseurs,
        (SELECT COUNT(*) FROM ventes WHERE TRUNC(date_vente, 'MM') = TRUNC(SYSDATE, 'MM') AND statut = 'VALIDEE') AS total_ventes_mois,
        (SELECT NVL(SUM(total_ttc), 0) FROM ventes WHERE TRUNC(date_vente, 'MM') = TRUNC(SYSDATE, 'MM') AND statut = 'VALIDEE') AS chiffre_affaires_mois
      FROM dual
    `);

    res.json(stats ?? {
      ventes_aujourdhui: 0,
      total_produits: 0,
      produits_alerte: 0,
      total_clients: 0,
      total_fournisseurs: 0,
      total_ventes_mois: 0,
      chiffre_affaires_mois: 0
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors du chargement des statistiques' });
  }
});
