import oracledb, { type Connection, type BindParameters } from 'oracledb';
import { getOraclePool } from '../db/oracle.js';

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

export async function withConnection<T>(
  fn: (conn: Connection) => Promise<T>
): Promise<T> {
  const pool = await getOraclePool();
  const conn = await pool.getConnection();
  try {
    return await fn(conn);
  } finally {
    await conn.close();
  }
}

function keysToLowercase<T>(obj: any): T {
  if (!obj || typeof obj !== 'object') return obj as T;
  if (obj instanceof Date) return obj as any;
  if (Array.isArray(obj)) {
    return obj.map(keysToLowercase) as any;
  }
  const newObj: any = {};
  for (const [key, value] of Object.entries(obj)) {
    newObj[key.toLowerCase()] = keysToLowercase(value);
  }
  return newObj as T;
}

export async function query<T extends Record<string, unknown>>(
  sql: string,
  binds: BindParameters = {}
): Promise<T[]> {
  return withConnection(async (conn) => {
    const result = await conn.execute<any>(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT
    });
    return keysToLowercase<T[]>(result.rows ?? []);
  });
}

export async function queryOne<T extends Record<string, unknown>>(
  sql: string,
  binds: BindParameters = {}
): Promise<T | null> {
  const rows = await query<T>(sql, binds);
  return rows[0] ?? null;
}

export async function execute(
  sql: string,
  binds: BindParameters = {},
  autoCommit = true
) {
  return withConnection(async (conn) => {
    return conn.execute(sql, binds, { autoCommit });
  });
}

export function getFriendlyErrorMessage(err: any): string {
  if (!err) return 'Une erreur inconnue est survenue.';
  const code = String(err.code || err.message || '');
  if (code.includes('ORA-01438')) {
    return 'Erreur de saisie : une valeur numérique dépasse la limite de taille ou de décimales autorisée (ex: Taux TVA ou Prix trop grand).';
  }
  if (code.includes('ORA-00001')) {
    return 'Erreur de doublon : cette valeur existe déjà dans la base (ex: code produit ou identifiant déjà utilisé).';
  }
  if (code.includes('ORA-01400') || code.includes('ORA-01407')) {
    return 'Erreur : un champ obligatoire est manquant ou vide.';
  }
  if (code.includes('ORA-02291')) {
    return 'Erreur d\'association : l\'élément parent ou associé sélectionné n\'existe pas.';
  }
  if (code.includes('ORA-02292')) {
    return 'Suppression impossible : cet élément est encore lié à d\'autres données actives (ex: ventes, achats ou stock).';
  }
  return err.message || 'Erreur lors du traitement de la base de données.';
}
