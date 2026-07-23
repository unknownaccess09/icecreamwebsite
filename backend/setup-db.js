require('dotenv').config();
const { Pool } = require('pg');

// Remove query parameters like ?sslmode=require from the URL
const dbUrl = process.env.DATABASE_URL.split('?')[0];

const pool = new Pool({
  connectionString: dbUrl,
  ssl: { rejectUnauthorized: false },
});

const schema = `
CREATE TABLE IF NOT EXISTS feedback (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    contact VARCHAR(100),
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    flavor VARCHAR(50) NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback (created_at DESC);
`;

pool.query(schema)
  .then(() => {
    console.log('✅ Feedback table created successfully!');
    pool.end();
  })
  .catch((err) => {
    console.error('❌ Error:', err.message);
    pool.end();
  });
