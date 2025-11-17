const express = require('express');
const router = express.Router();

// Simulated contract data
const contracts = [
  {
    id: 'C-1023',
    agency: 'NASA',
    status: 'Open',
    deadline: '2025-11-15',
    lastUpdated: '2025-10-05'
  },
  {
    id: 'C-1045',
    agency: 'DoD',
    status: 'Closed',
    deadline: '2025-09-30',
    lastUpdated: '2025-09-28'
  }
];

// GET /contracts endpoint
router.get('/', (req, res) => {
  const { agency, status } = req.query;
  let filtered = contracts;

  if (agency) {
    filtered = filtered.filter(c => c.agency === agency);
  }
  if (status) {
    filtered = filtered.filter(c => c.status === status);
  }

  res.json({ contracts: filtered });
});

module.exports = router;