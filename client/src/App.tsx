const modules = [
  {
    title: 'Stock',
    description: 'Suivre les produits, les niveaux de stock, les alertes de rupture et les mouvements de stock.'
  },
  {
    title: 'Ventes',
    description: 'Enregistrer les ventes, generer les tickets et surveiller les encaissements en temps reel.'
  },
  {
    title: 'Fournisseurs',
    description: 'Gerer les fiches fournisseurs, les commandes d achat et l historique de reapprovisionnement.'
  },
  {
    title: 'Rapports',
    description: 'Consulter les ventes du jour, les meilleurs produits et les tableaux de bord de performance.'
  }
];

export default function App() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Plateforme de gestion de supérette</p>
          <h1>Gerez le magasin depuis un seul tableau de bord.</h1>
          <p className="lede">
            Une application de depart pour gerer les produits, les ventes, les achats et le
            stock avec React, Node.js et Oracle.
          </p>
          <div className="actions">
            <a className="primary" href="#modules">Voir les modules</a>
            <a className="secondary" href="http://localhost:4001/api/health">Verifier l API</a>
          </div>
        </div>

        <aside className="stats-card">
          <span className="card-label">Aujourd hui</span>
          <strong>Le stock est synchronise</strong>
          <p>Connectez le backend Oracle et commencez le suivi des ventes des le premier jour.</p>
          <div className="mini-grid">
            <div>
              <span>Stock faible</span>
              <strong>12</strong>
            </div>
            <div>
              <span>Commandes</span>
              <strong>8</strong>
            </div>
            <div>
              <span>Ventes</span>
              <strong>34</strong>
            </div>
            <div>
              <span>Marge</span>
              <strong>18%</strong>
            </div>
          </div>
        </aside>
      </section>

      <section id="modules" className="modules">
        {modules.map((module) => (
          <article className="module-card" key={module.title}>
            <h2>{module.title}</h2>
            <p>{module.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}