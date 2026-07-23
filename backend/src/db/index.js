const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// SSL config for Aiven PostgreSQL
// Aiven free tier uses self-signed certs, so we disable strict verification
// while still using encrypted SSL connections
const sslConfig = process.env.DATABASE_URL
  ? { rejectUnauthorized: false }
  : false;

// Strip sslmode from the connection string — the pg library in newer versions
// treats sslmode=require as verify-full, which rejects Aiven's self-signed certs.
// We handle SSL ourselves via the ssl config object above.
const connectionString = (process.env.DATABASE_URL || '')
  .replace(/[?&]sslmode=[^&]*/g, '')
  .replace(/\?$/, '');

const pool = new Pool({
  connectionString,
  ssl: sslConfig,
});

// Test connection on startup
pool.query('SELECT NOW()')
  .then(() => console.log('✅ Connected to PostgreSQL'))
  .catch((err) => console.error('❌ PostgreSQL connection error:', err.message));

module.exports = pool;
