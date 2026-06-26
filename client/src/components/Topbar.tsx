import React from 'react';

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-search">
        <span className="search-icon">🔍</span>
        <input type="search" placeholder="Rechercher un module, produit, client..." />
      </div>
      <div className="topbar-actions">
        <div className="topbar-status">
          <span className="status-dot" />
          Système actif
        </div>
        <div className="topbar-profile">
          <span className="profile-avatar">IH</span>
          <div>
            <strong>Ibrahim</strong>
            <span>Administrateur</span>
          </div>
        </div>
      </div>
    </header>
  );
}
