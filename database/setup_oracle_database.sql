-- ==============================================================================
-- SCRIPT DE CREATION ET DE INITIALISATION DE LA BASE DE DONNEES ORACLE
-- Application : Gestion de Supérette (React & Node.js/TypeScript Express)
-- Outil : Oracle SQL Developer / SQL*Plus
-- Auteur : Antigravity Coding Assistant
-- ==============================================================================

SET AUTOCOMMIT ON;
SET SERVEROUTPUT ON;

PROMPT =========================================================================;
PROMPT NETTOYAGE DE LA BASE DE DONNEES (DROP DES ANCIENS OBJETS S'ILS EXISTENT);
PROMPT =========================================================================;

-- Supprimer les tables dépendantes en premier
BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE paiements CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table PAIEMENTS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE achat_lignes CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table ACHAT_LIGNES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE vente_lignes CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table VENTE_LIGNES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE stock_mouvements CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table STOCK_MOUVEMENTS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE achats CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table ACHATS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE ventes CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table VENTES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE produits CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table PRODUITS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE clients CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table CLIENTS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE fournisseurs CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table FOURNISSEURS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE categories CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table CATEGORIES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE utilisateurs CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table UTILISATEURS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE roles CASCADE CONSTRAINTS PURGE';
  DBMS_OUTPUT.PUT_LINE('Table ROLES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF; END;
/

-- Supprimer les séquences associées
BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_roles';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_ROLES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_utilisateurs';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_UTILISATEURS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_categories';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_CATEGORIES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_fournisseurs';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_FOURNISSEURS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_produits';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_PRODUITS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_clients';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_CLIENTS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_stock_mouvements';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_STOCK_MOUVEMENTS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_ventes';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_VENTES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_vente_lignes';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_VENTE_LIGNES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_achats';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_ACHATS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_achat_lignes';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_ACHAT_LIGNES supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_paiements';
  DBMS_OUTPUT.PUT_LINE('Sequence SEQ_PAIEMENTS supprimee.');
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -2289 THEN RAISE; END IF; END;
/

PROMPT =========================================================================;
PROMPT CREATION DES TABLES, SEQUENCES ET TRIGGERS;
PROMPT =========================================================================;

-- 1. Table ROLES
CREATE TABLE roles (
  id_role NUMBER PRIMARY KEY,
  code_role VARCHAR2(50) NOT NULL UNIQUE,
  libelle_role VARCHAR2(100) NOT NULL
);

CREATE SEQUENCE seq_roles START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_roles_bi BEFORE INSERT ON roles
FOR EACH ROW
BEGIN
  IF :NEW.id_role IS NULL THEN
    SELECT seq_roles.NEXTVAL INTO :NEW.id_role FROM dual;
  END IF;
END;
/

-- 2. Table UTILISATEURS
CREATE TABLE utilisateurs (
  id_utilisateur NUMBER PRIMARY KEY,
  id_role NUMBER NOT NULL,
  nom_complet VARCHAR2(150) NOT NULL,
  nom_utilisateur VARCHAR2(80) NOT NULL UNIQUE,
  mot_de_passe_hash VARCHAR2(255) NOT NULL,
  email VARCHAR2(150),
  telephone VARCHAR2(30),
  actif NUMBER(1) DEFAULT 1 NOT NULL,
  cree_le TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  mis_a_jour_le TIMESTAMP,
  CONSTRAINT fk_utilisateurs_roles FOREIGN KEY (id_role) REFERENCES roles (id_role),
  CONSTRAINT ck_utilisateurs_actif CHECK (actif IN (0, 1))
);

CREATE SEQUENCE seq_utilisateurs START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_utilisateurs_bi BEFORE INSERT ON utilisateurs
FOR EACH ROW
BEGIN
  IF :NEW.id_utilisateur IS NULL THEN
    SELECT seq_utilisateurs.NEXTVAL INTO :NEW.id_utilisateur FROM dual;
  END IF;
END;
/

-- 3. Table CATEGORIES
CREATE TABLE categories (
  id_categorie NUMBER PRIMARY KEY,
  libelle_categorie VARCHAR2(120) NOT NULL UNIQUE,
  description_categorie VARCHAR2(255),
  actif NUMBER(1) DEFAULT 1 NOT NULL,
  cree_le TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  mis_a_jour_le TIMESTAMP,
  CONSTRAINT ck_categories_actif CHECK (actif IN (0, 1))
);

CREATE SEQUENCE seq_categories START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_categories_bi BEFORE INSERT ON categories
FOR EACH ROW
BEGIN
  IF :NEW.id_categorie IS NULL THEN
    SELECT seq_categories.NEXTVAL INTO :NEW.id_categorie FROM dual;
  END IF;
END;
/

-- 4. Table FOURNISSEURS
CREATE TABLE fournisseurs (
  id_fournisseur NUMBER PRIMARY KEY,
  nom_fournisseur VARCHAR2(150) NOT NULL,
  contact VARCHAR2(150),
  telephone VARCHAR2(30),
  email VARCHAR2(150),
  adresse VARCHAR2(255),
  actif NUMBER(1) DEFAULT 1 NOT NULL,
  cree_le TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  mis_a_jour_le TIMESTAMP,
  CONSTRAINT ck_fournisseurs_actif CHECK (actif IN (0, 1))
);

CREATE SEQUENCE seq_fournisseurs START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_fournisseurs_bi BEFORE INSERT ON fournisseurs
FOR EACH ROW
BEGIN
  IF :NEW.id_fournisseur IS NULL THEN
    SELECT seq_fournisseurs.NEXTVAL INTO :NEW.id_fournisseur FROM dual;
  END IF;
END;
/

-- 5. Table PRODUITS
CREATE TABLE produits (
  id_produit NUMBER PRIMARY KEY,
  id_categorie NUMBER NOT NULL,
  code_produit VARCHAR2(50) NOT NULL UNIQUE,
  libelle_produit VARCHAR2(150) NOT NULL,
  description_produit VARCHAR2(255),
  unite_mesure VARCHAR2(30) DEFAULT 'piece' NOT NULL,
  prix_achat NUMBER(10, 2) DEFAULT 0 NOT NULL,
  prix_vente NUMBER(10, 2) NOT NULL,
  taux_tva NUMBER(5, 2) DEFAULT 0 NOT NULL,
  seuil_alerte NUMBER(10, 2) DEFAULT 0 NOT NULL,
  actif NUMBER(1) DEFAULT 1 NOT NULL,
  cree_le TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  mis_a_jour_le TIMESTAMP,
  CONSTRAINT fk_produits_categories FOREIGN KEY (id_categorie) REFERENCES categories (id_categorie),
  CONSTRAINT ck_produits_actif CHECK (actif IN (0, 1)),
  CONSTRAINT ck_produits_prix_achat CHECK (prix_achat >= 0),
  CONSTRAINT ck_produits_prix_vente CHECK (prix_vente >= 0),
  CONSTRAINT ck_produits_taux_tva CHECK (taux_tva >= 0),
  CONSTRAINT ck_produits_seuil_alerte CHECK (seuil_alerte >= 0)
);

CREATE SEQUENCE seq_produits START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_produits_bi BEFORE INSERT ON produits
FOR EACH ROW
BEGIN
  IF :NEW.id_produit IS NULL THEN
    SELECT seq_produits.NEXTVAL INTO :NEW.id_produit FROM dual;
  END IF;
END;
/

-- 6. Table CLIENTS
CREATE TABLE clients (
  id_client NUMBER PRIMARY KEY,
  nom_complet VARCHAR2(150) NOT NULL,
  telephone VARCHAR2(30),
  email VARCHAR2(150),
  adresse VARCHAR2(255),
  actif NUMBER(1) DEFAULT 1 NOT NULL,
  cree_le TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  mis_a_jour_le TIMESTAMP,
  CONSTRAINT ck_clients_actif CHECK (actif IN (0, 1))
);

CREATE SEQUENCE seq_clients START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_clients_bi BEFORE INSERT ON clients
FOR EACH ROW
BEGIN
  IF :NEW.id_client IS NULL THEN
    SELECT seq_clients.NEXTVAL INTO :NEW.id_client FROM dual;
  END IF;
END;
/

-- 7. Table STOCK_MOUVEMENTS
CREATE TABLE stock_mouvements (
  id_mouvement_stock NUMBER PRIMARY KEY,
  id_produit NUMBER NOT NULL,
  type_mouvement VARCHAR2(20) NOT NULL,
  quantite NUMBER(12, 3) NOT NULL,
  prix_unitaire NUMBER(10, 2),
  reference_document VARCHAR2(80),
  commentaire VARCHAR2(255),
  cree_par NUMBER,
  cree_le TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  CONSTRAINT fk_stock_mouvements_produits FOREIGN KEY (id_produit) REFERENCES produits (id_produit),
  CONSTRAINT fk_stock_mouv_utilisateurs FOREIGN KEY (cree_par) REFERENCES utilisateurs (id_utilisateur),
  CONSTRAINT ck_stock_mouvements_type CHECK (type_mouvement IN ('ENTREE', 'SORTIE', 'AJUSTEMENT')),
  CONSTRAINT ck_stock_mouvements_quantite CHECK (quantite > 0),
  CONSTRAINT ck_stock_mouvements_prix CHECK (prix_unitaire IS NULL OR prix_unitaire >= 0)
);

CREATE SEQUENCE seq_stock_mouvements START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_stock_mouvements_bi BEFORE INSERT ON stock_mouvements
FOR EACH ROW
BEGIN
  IF :NEW.id_mouvement_stock IS NULL THEN
    SELECT seq_stock_mouvements.NEXTVAL INTO :NEW.id_mouvement_stock FROM dual;
  END IF;
END;
/

-- 8. Table VENTES
CREATE TABLE ventes (
  id_vente NUMBER PRIMARY KEY,
  numero_vente VARCHAR2(50) NOT NULL UNIQUE,
  id_client NUMBER,
  id_utilisateur NUMBER NOT NULL,
  date_vente TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  mode_paiement VARCHAR2(20) NOT NULL,
  total_ht NUMBER(12, 2) DEFAULT 0 NOT NULL,
  total_tva NUMBER(12, 2) DEFAULT 0 NOT NULL,
  total_ttc NUMBER(12, 2) DEFAULT 0 NOT NULL,
  statut VARCHAR2(20) DEFAULT 'VALIDEE' NOT NULL,
  commentaire VARCHAR2(255),
  CONSTRAINT fk_ventes_clients FOREIGN KEY (id_client) REFERENCES clients (id_client),
  CONSTRAINT fk_ventes_utilisateurs FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs (id_utilisateur),
  CONSTRAINT ck_ventes_mode_paiement CHECK (mode_paiement IN ('ESPECES', 'CARTE', 'VIREMENT', 'MOBILE')),
  CONSTRAINT ck_ventes_statut CHECK (statut IN ('BROUILLON', 'VALIDEE', 'ANNULEE')),
  CONSTRAINT ck_ventes_totaux CHECK (total_ht >= 0 AND total_tva >= 0 AND total_ttc >= 0)
);

CREATE SEQUENCE seq_ventes START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_ventes_bi BEFORE INSERT ON ventes
FOR EACH ROW
BEGIN
  IF :NEW.id_vente IS NULL THEN
    SELECT seq_ventes.NEXTVAL INTO :NEW.id_vente FROM dual;
  END IF;
END;
/

-- 9. Table VENTE_LIGNES
CREATE TABLE vente_lignes (
  id_vente_ligne NUMBER PRIMARY KEY,
  id_vente NUMBER NOT NULL,
  id_produit NUMBER NOT NULL,
  quantite NUMBER(12, 3) NOT NULL,
  prix_unitaire NUMBER(10, 2) NOT NULL,
  taux_tva NUMBER(5, 2) DEFAULT 0 NOT NULL,
  montant_ligne NUMBER(12, 2) NOT NULL,
  CONSTRAINT fk_vente_lignes_ventes FOREIGN KEY (id_vente) REFERENCES ventes (id_vente) ON DELETE CASCADE,
  CONSTRAINT fk_vente_lignes_produits FOREIGN KEY (id_produit) REFERENCES produits (id_produit),
  CONSTRAINT ck_vente_lignes_quantite CHECK (quantite > 0),
  CONSTRAINT ck_vente_lignes_prix CHECK (prix_unitaire >= 0),
  CONSTRAINT ck_vente_lignes_tva CHECK (taux_tva >= 0),
  CONSTRAINT ck_vente_lignes_montant CHECK (montant_ligne >= 0)
);

CREATE SEQUENCE seq_vente_lignes START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_vente_lignes_bi BEFORE INSERT ON vente_lignes
FOR EACH ROW
BEGIN
  IF :NEW.id_vente_ligne IS NULL THEN
    SELECT seq_vente_lignes.NEXTVAL INTO :NEW.id_vente_ligne FROM dual;
  END IF;
END;
/

-- 10. Table ACHATS
CREATE TABLE achats (
  id_achat NUMBER PRIMARY KEY,
  numero_achat VARCHAR2(50) NOT NULL UNIQUE,
  id_fournisseur NUMBER NOT NULL,
  id_utilisateur NUMBER NOT NULL,
  date_achat TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  total_ht NUMBER(12, 2) DEFAULT 0 NOT NULL,
  total_tva NUMBER(12, 2) DEFAULT 0 NOT NULL,
  total_ttc NUMBER(12, 2) DEFAULT 0 NOT NULL,
  statut VARCHAR2(20) DEFAULT 'VALIDE' NOT NULL,
  commentaire VARCHAR2(255),
  CONSTRAINT fk_achats_fournisseurs FOREIGN KEY (id_fournisseur) REFERENCES fournisseurs (id_fournisseur),
  CONSTRAINT fk_achats_utilisateurs FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs (id_utilisateur),
  CONSTRAINT ck_achats_statut CHECK (statut IN ('BROUILLON', 'VALIDE', 'ANNULE')),
  CONSTRAINT ck_achats_totaux CHECK (total_ht >= 0 AND total_tva >= 0 AND total_ttc >= 0)
);

CREATE SEQUENCE seq_achats START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_achats_bi BEFORE INSERT ON achats
FOR EACH ROW
BEGIN
  IF :NEW.id_achat IS NULL THEN
    SELECT seq_achats.NEXTVAL INTO :NEW.id_achat FROM dual;
  END IF;
END;
/

-- 11. Table ACHAT_LIGNES
CREATE TABLE achat_lignes (
  id_achat_ligne NUMBER PRIMARY KEY,
  id_achat NUMBER NOT NULL,
  id_produit NUMBER NOT NULL,
  quantite NUMBER(12, 3) NOT NULL,
  prix_unitaire NUMBER(10, 2) NOT NULL,
  taux_tva NUMBER(5, 2) DEFAULT 0 NOT NULL,
  montant_ligne NUMBER(12, 2) NOT NULL,
  CONSTRAINT fk_achat_lignes_achats FOREIGN KEY (id_achat) REFERENCES achats (id_achat) ON DELETE CASCADE,
  CONSTRAINT fk_achat_lignes_produits FOREIGN KEY (id_produit) REFERENCES produits (id_produit),
  CONSTRAINT ck_achat_lignes_quantite CHECK (quantite > 0),
  CONSTRAINT ck_achat_lignes_prix CHECK (prix_unitaire >= 0),
  CONSTRAINT ck_achat_lignes_tva CHECK (taux_tva >= 0),
  CONSTRAINT ck_achat_lignes_montant CHECK (montant_ligne >= 0)
);

CREATE SEQUENCE seq_achat_lignes START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_achat_lignes_bi BEFORE INSERT ON achat_lignes
FOR EACH ROW
BEGIN
  IF :NEW.id_achat_ligne IS NULL THEN
    SELECT seq_achat_lignes.NEXTVAL INTO :NEW.id_achat_ligne FROM dual;
  END IF;
END;
/

-- 12. Table PAIEMENTS
CREATE TABLE paiements (
  id_paiement NUMBER PRIMARY KEY,
  id_vente NUMBER NOT NULL,
  mode_paiement VARCHAR2(20) NOT NULL,
  montant NUMBER(12, 2) NOT NULL,
  reference_paiement VARCHAR2(80),
  statut VARCHAR2(20) DEFAULT 'CONFIRME' NOT NULL,
  cree_le TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  CONSTRAINT fk_paiements_ventes FOREIGN KEY (id_vente) REFERENCES ventes (id_vente) ON DELETE CASCADE,
  CONSTRAINT ck_paiements_mode CHECK (mode_paiement IN ('ESPECES', 'CARTE', 'VIREMENT', 'MOBILE')),
  CONSTRAINT ck_paiements_montant CHECK (montant > 0),
  CONSTRAINT ck_paiements_statut CHECK (statut IN ('EN_ATTENTE', 'CONFIRME', 'ANNULE'))
);

CREATE SEQUENCE seq_paiements START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

CREATE OR REPLACE TRIGGER trg_paiements_bi BEFORE INSERT ON paiements
FOR EACH ROW
BEGIN
  IF :NEW.id_paiement IS NULL THEN
    SELECT seq_paiements.NEXTVAL INTO :NEW.id_paiement FROM dual;
  END IF;
END;
/

PROMPT =========================================================================;
PROMPT CREATION DES INDEX DE RECHERCHE OPTIMISEE;
PROMPT =========================================================================;

CREATE INDEX idx_produits_categorie ON produits (id_categorie);
CREATE INDEX idx_stock_mouvements_produit ON stock_mouvements (id_produit);
CREATE INDEX idx_ventes_date ON ventes (date_vente);
CREATE INDEX idx_vente_lignes_vente ON vente_lignes (id_vente);
CREATE INDEX idx_achats_date ON achats (date_achat);
CREATE INDEX idx_achat_lignes_achat ON achat_lignes (id_achat);
CREATE INDEX idx_paiements_vente ON paiements (id_vente);

PROMPT =========================================================================;
PROMPT INSERTION DES DONNEES DE CONFIGURATION ET DE GRAINE (SEEDS);
PROMPT =========================================================================;

-- Insertion des Rôles Standard
INSERT INTO roles (code_role, libelle_role) VALUES ('ADMIN', 'Administrateur');
INSERT INTO roles (code_role, libelle_role) VALUES ('VENDEUR', 'Vendeur');
INSERT INTO roles (code_role, libelle_role) VALUES ('GERANT', 'Gestionnaire de stock');

-- Insertion de l'Administrateur par défaut (Mot de passe: admin)
-- Le hash correspond au SHA-256 hex digest attendu par l'application
INSERT INTO utilisateurs (id_role, nom_complet, nom_utilisateur, mot_de_passe_hash, email, telephone, actif)
SELECT id_role, 'Administrateur', 'admin', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'admin@superette.com', '+21612345678', 1
FROM roles
WHERE code_role = 'ADMIN';

-- Insertion de Vendeurs de test
INSERT INTO utilisateurs (id_role, nom_complet, nom_utilisateur, mot_de_passe_hash, email, telephone, actif)
SELECT id_role, 'Mohamed Ben Ali', 'mohamed', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'mohamed@superette.com', '+21622334455', 1
FROM roles
WHERE code_role = 'VENDEUR';

-- Insertion des Catégories de base
INSERT INTO categories (libelle_categorie, description_categorie, actif) VALUES ('Général', 'Catégorie générale par défaut', 1);
INSERT INTO categories (libelle_categorie, description_categorie, actif) VALUES ('Alimentation générale', 'Épicerie, pâtes, riz, huiles et conserves', 1);
INSERT INTO categories (libelle_categorie, description_categorie, actif) VALUES ('Boissons', 'Eaux minérales, jus, sodas et boissons gazeuses', 1);
INSERT INTO categories (libelle_categorie, description_categorie, actif) VALUES ('Produits laitiers', 'Lait, yaourts, fromages, beurre et crème', 1);
INSERT INTO categories (libelle_categorie, description_categorie, actif) VALUES ('Entretien & Nettoyage', 'Détergents, savon de ménage et produits d entretien', 1);

COMMIT;

PROMPT =========================================================================;
PROMPT BILAN DE L INITIATION DU SCHEMA;
PROMPT =========================================================================;
SELECT table_name FROM user_tables ORDER BY table_name;
SELECT sequence_name FROM user_sequences ORDER BY sequence_name;
PROMPT =========================================================================;
PROMPT BASE DE DONNEES INITIALISEE AVEC SUCCÈS POUR LA SUPERETTE !;
PROMPT =========================================================================;
