const express = require('express');
const router = express.Router();

// Year-to-date performance summary
router.get('/performance', (req, res) => {
  res.json({
    YTD: { wins: 10, losses: 5, push: 2 },
    historical: [
      { season: 2025, wins: 12, losses: 6, push: 1 },
      { season: 2024, wins: 9, losses: 7, push: 0 },
    ],
  });
});

// Access summary metrics
router.get('/summary', (req, res) => {
  res.json({
    totalPicks: 25,
    freePicks: 10,
    premiumPicks: 15,
    winRate: '60%',
  });
});

module.exports = router;
