-- Scoop & Smile — Feedback Table Schema
-- Run this SQL on your Aiven PostgreSQL instance

CREATE TABLE IF NOT EXISTS feedback (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    contact VARCHAR(100),
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    flavor VARCHAR(50) NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Optional: index for sorting by date
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback (created_at DESC);
