const db = require('../config/db');

const Job = {
  create: async (jobData) => {
    const { name, db_config, sql_query, schedule, recipient_email } = jobData;
    const query = `
      INSERT INTO jobs (name, db_config, sql_query, schedule, recipient_email)
      VALUES ($1, $2, $3, $4, $5) RETURNING *`;
    const values = [name, db_config, sql_query, schedule, recipient_email];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

getAll: async () => {
    const query = 'SELECT * FROM jobs ORDER BY created_at DESC';
    const { rows } = await db.query(query);
    return rows;
  }
};
module.exports = Job;