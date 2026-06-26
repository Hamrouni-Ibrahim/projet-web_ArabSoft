import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

import ProduitsList from './pages/produits/List';
import ProduitsForm from './pages/produits/Form';
import CategoriesList from './pages/categories/List';
import CategoriesForm from './pages/categories/Form';
import FournisseursList from './pages/fournisseurs/List';
import FournisseursForm from './pages/fournisseurs/Form';
import ClientsList from './pages/clients/List';
import ClientsForm from './pages/clients/Form';
import UtilisateursList from './pages/utilisateurs/List';
import UtilisateursForm from './pages/utilisateurs/Form';
import RolesList from './pages/roles/List';
import RolesForm from './pages/roles/Form';
import StockList from './pages/stock/List';
import StockForm from './pages/stock/Form';
import VentesList from './pages/ventes/List';
import VentesForm from './pages/ventes/Form';
import AchatsList from './pages/achats/List';
import AchatsForm from './pages/achats/Form';
import PaiementsList from './pages/paiements/List';
import PaiementsForm from './pages/paiements/Form';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/produits" element={<ProduitsList />} />
          <Route path="/produits/creer" element={<ProduitsForm />} />
          <Route path="/produits/:id/editer" element={<ProduitsForm />} />

          <Route path="/categories" element={<CategoriesList />} />
          <Route path="/categories/creer" element={<CategoriesForm />} />
          <Route path="/categories/:id/editer" element={<CategoriesForm />} />

          <Route path="/fournisseurs" element={<FournisseursList />} />
          <Route path="/fournisseurs/creer" element={<FournisseursForm />} />
          <Route path="/fournisseurs/:id/editer" element={<FournisseursForm />} />

          <Route path="/clients" element={<ClientsList />} />
          <Route path="/clients/creer" element={<ClientsForm />} />
          <Route path="/clients/:id/editer" element={<ClientsForm />} />

          <Route path="/utilisateurs" element={<UtilisateursList />} />
          <Route path="/utilisateurs/creer" element={<UtilisateursForm />} />
          <Route path="/utilisateurs/:id/editer" element={<UtilisateursForm />} />

          <Route path="/roles" element={<RolesList />} />
          <Route path="/roles/creer" element={<RolesForm />} />
          <Route path="/roles/:id/editer" element={<RolesForm />} />

          <Route path="/stock" element={<StockList />} />
          <Route path="/stock/creer" element={<StockForm />} />
          <Route path="/stock/:id/editer" element={<StockForm />} />

          <Route path="/ventes" element={<VentesList />} />
          <Route path="/ventes/creer" element={<VentesForm />} />
          <Route path="/ventes/:id/editer" element={<VentesForm />} />

          <Route path="/achats" element={<AchatsList />} />
          <Route path="/achats/creer" element={<AchatsForm />} />
          <Route path="/achats/:id/editer" element={<AchatsForm />} />

          <Route path="/paiements" element={<PaiementsList />} />
          <Route path="/paiements/creer" element={<PaiementsForm />} />
          <Route path="/paiements/:id/editer" element={<PaiementsForm />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
