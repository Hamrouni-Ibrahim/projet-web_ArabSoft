import oracledb, { type Pool } from 'oracledb';
import { env } from '../config/env.js';

try {
  oracledb.initOracleClient();
  console.log('Oracle Thick mode initialized successfully.');
} catch (err) {
  const message = (err as Error).message;
  if (!message.includes('already') && !message.includes('initialized')) {
    console.warn('Warning initializing Oracle Client (Thick mode):', err);
  }
}

let poolPromise: Promise<Pool> | null = null;

function buildConnectionCandidates(connectionString: string) {
  const trimmed = connectionString.trim();
  const candidates = new Set<string>();
  const fallbackServices = ['XEPDB1', 'XE', 'ORCLPDB1', 'ORCL'];

  if (trimmed) {
    candidates.add(trimmed);
    candidates.add(trimmed.replace(/\\/g, '/'));
  }

  const easyConnectMatch = trimmed.match(/^(?<host>[^:/\s]+):(?<port>\d+)\/(?<service>[^\s/]+)$/i);
  if (easyConnectMatch?.groups) {
    const { host, port, service } = easyConnectMatch.groups;
    candidates.add(`${host}:${port}/${service}`);
    candidates.add(`${host}:${port}/${service.toUpperCase()}`);
    candidates.add(`${host}:${port}/${service.toLowerCase()}`);
    candidates.add(service);
    candidates.add(service.toUpperCase());
    candidates.add(service.toLowerCase());

    for (const fallbackService of fallbackServices) {
      candidates.add(`${host}:${port}/${fallbackService}`);
    }
  }

  for (const fallbackService of fallbackServices) {
    candidates.add(`localhost:1521/${fallbackService}`);
    candidates.add(`127.0.0.1:1521/${fallbackService}`);
  }

  return [...candidates].filter(Boolean);
}

async function createOraclePool() {
  const connectionCandidates = buildConnectionCandidates(env.oracleConnectionString);

  let lastError: unknown;
  for (const candidate of connectionCandidates) {
    try {
      console.log(`Connecting to Oracle as ${env.oracleUser} @ ${candidate}`);
      return await oracledb.createPool({
        user: env.oracleUser,
        password: env.oraclePassword,
        connectionString: candidate,
        poolMin: 1,
        poolMax: 5,
        poolIncrement: 1
      });
    } catch (error) {
      lastError = error;
      const code = (error as { code?: string }).code ?? 'UNKNOWN';
      console.warn(`Oracle connection failed for ${candidate} (${code})`);
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Unable to connect to Oracle.');
}

export async function getOraclePool() {
  if (!env.oracleUser || !env.oraclePassword || !env.oracleConnectionString) {
    throw new Error('Oracle environment variables are not configured.');
  }

  if (!poolPromise) {
    poolPromise = createOraclePool().catch((error) => {
      poolPromise = null;
      throw error;
    });
  }

  return poolPromise;
}