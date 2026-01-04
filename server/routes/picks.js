const express = require('express');
const router = express.Router();

// GET all picks (public)
router.get('/', (req, res) => {
  res.json([
    {
      id: 1,
      sport: 'NFL',
      matchup: 'Team A vs Team B',
      type: 'Spread',
      underdog: true,
      odds: '+3',
      date: '2026-01-03T19:00:00Z',
      status: 'pending',
      access: 'free',
      notes: 'Example reasoning',
    },
    {
      id: 2,
      sport: 'NBA',
      matchup: 'Team X vs Team Y',
      type: 'Moneyline',
      underdog: false,
      odds: '-150',
      date: '2026-01-04T02:00:00Z',
      status: 'pending',
      access: 'premium',
      notes: 'Example reasoning',
    },
  ]);
});

// GET pick by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `Pick ${id} details`, id });
});

module.exports = router;
