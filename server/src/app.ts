import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { healthRouter } from './routes/health.js';
import { dashboardRouter } from './routes/dashboard.js';
import { rolesRouter } from './routes/roles.js';
import { categoriesRouter } from './routes/categories.js';
import { fournisseursRouter } from './routes/fournisseurs.js';
import { clientsRouter } from './routes/clients.js';
import { utilisateursRouter } from './routes/utilisateurs.js';
import { produitsRouter } from './routes/produits.js';
import { stockRouter } from './routes/stock.js';
import { ventesRouter } from './routes/ventes.js';
import { achatsRouter } from './routes/achats.js';
import { paiementsRouter } from './routes/paiements.js';

export const app = express();

app.use(cors({ origin: env.clientOrigin }));
app.use(express.json());

app.use('/api', healthRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/roles', rolesRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/fournisseurs', fournisseursRouter);
app.use('/api/clients', clientsRouter);
app.use('/api/utilisateurs', utilisateursRouter);
app.use('/api/produits', produitsRouter);
app.use('/api/stock', stockRouter);
app.use('/api/ventes', ventesRouter);
app.use('/api/achats', achatsRouter);
app.use('/api/paiements', paiementsRouter);

app.get('/', (_request, response) => {
  response.send('Superette API is running');
});
