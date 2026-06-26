import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
dotenv.config({ path: path.join(rootDir, '.env'), override: true });

export const env = {
  port: Number(process.env.PORT ?? 4001),
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  oracleUser: (process.env.ORACLE_USER ?? '').trim().toUpperCase(),
  oraclePassword: process.env.ORACLE_PASSWORD ?? '',
  oracleConnectionString: (process.env.ORACLE_CONNECTION_STRING ?? '').trim()
};