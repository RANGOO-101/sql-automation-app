const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');
const { initScheduler } = require('./services/scheduler');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/jobs', require('./routes/jobRoutes'));

app.get('/', (req, res) => {
  res.send('API SQL Automation is running...');
});

db.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Error connecting to the database ', err);
  } else {
    console.log('Database Connection Verified at:', res.rows[0].now);
  }
});
initScheduler();
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} `);
});

