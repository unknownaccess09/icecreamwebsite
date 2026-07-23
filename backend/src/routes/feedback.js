const express = require('express');
const router = express.Router();
const pool = require('../db');
const {
  feedbackValidationRules,
  handleValidationErrors,
} = require('../middleware/validate');

/**
 * POST /api/feedback
 * Submit new feedback
 */
router.post('/', feedbackValidationRules, handleValidationErrors, async (req, res) => {
  try {
    const { name, contact, rating, flavor, comment } = req.body;

    const result = await pool.query(
      `INSERT INTO feedback (name, contact, rating, flavor, comment)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, created_at`,
      [name || null, contact || null, rating, flavor, comment]
    );

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback! 🍦',
      data: {
        id: result.rows[0].id,
        created_at: result.rows[0].created_at,
      },
    });
  } catch (err) {
    console.error('Error inserting feedback:', err);
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again later.',
    });
  }
});

/**
 * GET /api/feedback
 * Fetch all feedback (admin, token-protected)
 */
router.get('/', async (req, res) => {
  // Check admin token
  const token = req.headers['x-admin-token'] || req.query.token;
  if (token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized. Invalid admin token.',
    });
  }

  try {
    const sortBy = ['rating', 'created_at'].includes(req.query.sort)
      ? req.query.sort
      : 'created_at';
    const order = req.query.order === 'asc' ? 'ASC' : 'DESC';

    const result = await pool.query(
      `SELECT * FROM feedback ORDER BY ${sortBy} ${order}`
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (err) {
    console.error('Error fetching feedback:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback.',
    });
  }
});

/**
 * GET /api/feedback/stats
 * Aggregate stats: average rating, top flavor, total count
 */
router.get('/stats', async (req, res) => {
  // Check admin token
  const token = req.headers['x-admin-token'] || req.query.token;
  if (token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized. Invalid admin token.',
    });
  }

  try {
    const statsResult = await pool.query(`
      SELECT
        COUNT(*)::int AS total_feedback,
        ROUND(AVG(rating), 2) AS avg_rating,
        MAX(created_at) AS latest_feedback
      FROM feedback
    `);

    const flavorResult = await pool.query(`
      SELECT flavor, COUNT(*)::int AS count
      FROM feedback
      GROUP BY flavor
      ORDER BY count DESC
      LIMIT 5
    `);

    const ratingDist = await pool.query(`
      SELECT rating, COUNT(*)::int AS count
      FROM feedback
      GROUP BY rating
      ORDER BY rating
    `);

    res.json({
      success: true,
      data: {
        ...statsResult.rows[0],
        top_flavors: flavorResult.rows,
        rating_distribution: ratingDist.rows,
      },
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stats.',
    });
  }
});

module.exports = router;
