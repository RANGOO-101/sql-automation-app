const { Pool } = require('pg');

const executeExternalQuery = async (dbConfig, sqlQuery) => {
  const pool = new Pool({
    host: dbConfig.host,
    user: dbConfig.user,
    password: dbConfig.password,
    database: dbConfig.database,
    port: dbConfig.port || 5432,
    connectionTimeoutMillis: 5000, 
  });

  try {
    console.log(`Connexion à la base de données externe : ${dbConfig.database}...`);
    const result = await pool.query(sqlQuery);
    return result.rows;
  } catch (error) {
    console.error('Erreur lors de l’exécution SQL externe :', error.message);
    throw new Error(`Erreur DB Externe : ${error.message}`);
  } finally {
    await pool.end();
    console.log('Connexion externe fermée.');
  }
};

module.exports = { executeExternalQuery };