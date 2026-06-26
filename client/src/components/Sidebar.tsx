import React from 'react';
import { NavLink } from 'react-router-dom';

const navSections = [
  {
    title: 'Principal',
    links: [
      { to: '/dashboard', label: 'Tableau de bord', icon: '📈' }
    ]
  },
  {
    title: 'Catalogue',
    links: [
      { to: '/produits', label: 'Produits', icon: '📦' },
      { to: '/categories', label: 'Catégories', icon: '🏷️' },
      { to: '/stock', label: 'Stock', icon: '📊' }
    ]
  },
  {
    title: 'Commercial',
    links: [
      { to: '/ventes', label: 'Ventes', icon: '💰' },
      { to: '/achats', label: 'Achats', icon: '🛒' },
      { to: '/paiements', label: 'Paiements', icon: '💳' }
    ]
  },
  {
    title: 'Partenaires',
    links: [
      { to: '/clients', label: 'Clients', icon: '👥' },
      { to: '/fournisseurs', label: 'Fournisseurs', icon: '🏭' }
    ]
  },
  {
    title: 'Administration',
    links: [
      { to: '/utilisateurs', label: 'Utilisateurs', icon: '🔐' },
      { to: '/roles', label: 'Rôles', icon: '⚙️' }
    ]
  }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">🏪</span>
        <div>
          <div className="brand-name">Supérette</div>
          <div className="brand-sub">Gestion Pro</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navSections.map((section) => (
          <div key={section.title} className="nav-section">
            <div className="nav-section-title">{section.title}</div>
            {section.links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
