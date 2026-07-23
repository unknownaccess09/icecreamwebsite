const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Load CA certificate for Aiven SSL
let sslConfig = false;
const caPath = path.join(__dirname, 'ca.pem');

if (fs.existsSync(caPath)) {
  sslConfig = {
    rejectUnauthorized: true,
    ca: fs.readFileSync(caPath).toString(),
  };
} else if (process.env.DATABASE_URL?.includes('aiven')) {
  sslConfig = { rejectUnauthorized: true };
} else if (process.env.NODE_ENV === 'production') {
  sslConfig = { rejectUnauthorized: false };
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: sslConfig,
});

// Test connection on startup
pool.query('SELECT NOW()')
  .then(() => console.log('✅ Connected to PostgreSQL'))
  .catch((err) => console.error('❌ PostgreSQL connection error:', err.message));

module.exports = pool;
