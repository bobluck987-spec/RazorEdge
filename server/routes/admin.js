const express = require('express');
const router = express.Router();

// Create a new pick
router.post('/picks', (req, res) => {
  const pick = req.body;
  res.json({ message: 'Pick created', pick });
});

// Edit an existing pick
router.put('/picks/:id', (req, res) => {
  const { id } = req.params;
  const pick = req.body;
  res.json({ message: `Pick ${id} updated`, pick });
});

// Grade a pick (win/loss/push)
router.post('/picks/:id/grade', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  res.json({ message: `Pick ${id} graded`, status });
});

module.exports = router;
