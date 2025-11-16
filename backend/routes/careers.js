const express = require('express');
const router = express.Router();
const { recommendTopN, careerCatalog } = require('../utils/recommender');
const Course = require('../models/Course');

// Get catalog (optional - could be protected as well)
router.get('/catalog', (req, res) => res.json(careerCatalog));

// Recommend for a user payload (protected)
router.post('/recommend', async (req, res) => {
  try {
    // For protected route, you could also read profile from DB using req.user
    const user = req.body;
    const results = recommendTopN(user, 3);

    // For each result, find recommended courses matching gaps
    const enriched = await Promise.all(results.map(async r => {
      // Find courses whose topics match any gap item (case-insensitive)
      const courses = r.gap.length ? await Course.find({ topics: { $in: r.gap } }).limit(5) : [];
      return { ...r, courses };
    }));

    res.json(enriched);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
