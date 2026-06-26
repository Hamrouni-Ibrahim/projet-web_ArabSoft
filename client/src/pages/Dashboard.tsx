import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Alert from '../components/ui/Alert';

type Stats = {
  ventes_aujourdhui: number;
  total_produits: number;
  produits_alerte: number;
  total_clients: number;
  total_fournisseurs: number;
  total_ventes_mois: number;
  chiffre_affaires_mois: number;
};

const modules = [
  { to: '/produits', label: 'Produits', desc: 'Catalogue et tarifs', icon: '📦' },
  { to: '/categories', label: 'Catégories', desc: 'Organisation', icon: '🏷️' },
  { to: '/stock', label: 'Stock', desc: 'Mouvements', icon: '📊' },
  { to: '/ventes', label: 'Ventes', desc: 'Point de vente', icon: '💰' },
  { to: '/achats', label: 'Achats', desc: 'Approvisionnement', icon: '🛒' },
  { to: '/clients', label: 'Clients', desc: 'Fidélisation', icon: '👥' },
  { to: '/fournisseurs', label: 'Fournisseurs', desc: 'Partenaires', icon: '🏭' },
  { to: '/paiements', label: 'Paiements', desc: 'Encaissements', icon: '💳' },
  { to: '/utilisateurs', label: 'Utilisateurs', desc: 'Équipe', icon: '🔐' },
  { to: '/roles', label: 'Rôles', desc: 'Permissions', icon: '⚙️' }
];

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<Stats>('/dashboard/stats')
      .then((res) => setStats(res.data))
      .catch((err) => {
        const apiMsg = err?.response?.data?.error;
        setError(apiMsg ?? 'Impossible de charger les statistiques. Vérifiez que le serveur API et Oracle sont démarrés.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-page">
      <div className="dashboard-hero">
        <div>
          <p className="eyebrow">Supérette Manager</p>
          <h1 className="dashboard-title">Tableau de bord</h1>
          <p className="dashboard-lede">Vue d'ensemble de votre activité commerciale en temps réel.</p>
        </div>
        <div className="dashboard-date">
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>

      {error && <Alert type="error" message={error} />}

      <div className="kpi-grid">
        <div className="kpi-card kpi-highlight">
          <span className="kpi-label">Ventes aujourd'hui</span>
          <strong className="kpi-value">{loading ? '—' : stats?.ventes_aujourdhui ?? 0}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">CA du mois</span>
          <strong className="kpi-value">{loading ? '—' : `${Number(stats?.chiffre_affaires_mois ?? 0).toFixed(2)} DT`}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Produits actifs</span>
          <strong className="kpi-value">{loading ? '—' : stats?.total_produits ?? 0}</strong>
        </div>
        <div className="kpi-card kpi-warning">
          <span className="kpi-label">Alertes stock</span>
          <strong className="kpi-value">{loading ? '—' : stats?.produits_alerte ?? 0}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Clients</span>
          <strong className="kpi-value">{loading ? '—' : stats?.total_clients ?? 0}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Fournisseurs</span>
          <strong className="kpi-value">{loading ? '—' : stats?.total_fournisseurs ?? 0}</strong>
        </div>
      </div>

      <section className="modules-section">
        <h2 className="section-title">Modules</h2>
        <div className="modules-grid">
          {modules.map((m) => (
            <Link key={m.to} to={m.to} className="module-tile">
              <span className="module-icon">{m.icon}</span>
              <div>
                <strong>{m.label}</strong>
                <p>{m.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
