import oracledb from 'oracledb';

try {
  oracledb.initOracleClient();
  console.log('Oracle Thick mode initialized successfully.');
} catch (err) {
  console.error('Error initializing Oracle Client (Thick mode):', err);
}

const user = 'ibrahim';
const password = 'abc123';

const strings = [
  'localhost:1521/xe',
  'localhost:1521/XE',
  'localhost:1521/projet2A',
  '127.0.0.1:1521/xe'
];

for (const connectionString of strings) {
  try {
    const conn = await oracledb.getConnection({ user, password, connectionString });
    await conn.execute('SELECT 1 FROM dual');
    console.log(`SUCCESS: ${connectionString}`);
    await conn.close();
    process.exit(0);
  } catch (err) {
    const e = err as { code?: string; message?: string };
    console.log(`FAIL [${connectionString}]: ${e.code} - ${e.message}`);
  }
}

process.exit(1);
