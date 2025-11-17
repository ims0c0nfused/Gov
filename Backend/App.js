const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Load sample data from src/api.json
const dataPath = path.join(__dirname, '..', 'src', 'api.json');
let apiData = {};
try {
  apiData = require(dataPath);
} catch (err) {
  console.error('Failed to load api.json at', dataPath, err.message);
  apiData = { contracts: [] };
}

app.use(cors());
app.use(express.json());

// GET /contracts with optional filters: ?agency=...&status=...&date=YYYY-MM-DD
app.get('/contracts', (req, res) => {
  const { agency, status, date } = req.query;
  let contracts = Array.isArray(apiData.contracts) ? apiData.contracts : [];
  let filtered = contracts;

  if (agency) {
    filtered = filtered.filter(c => c.agency === agency);
  }
  if (status) {
    filtered = filtered.filter(c => c.status === status);
  }
  if (date) {
    filtered = filtered.filter(c => c.deadline === date || c.lastUpdated === date);
  }

  res.json({ contracts: filtered });
});
app.get('/', (req, res) => {
  // redirect browser to the API endpoint so opening http://localhost:5000 works
  res.redirect('/contracts');
});

// POST /notify — simulated notification endpoint for testing
app.post('/notify', (req, res) => {
  console.log('Notification payload received:', req.body || {});
  res.json({ success: true, message: 'Notification delivered' });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});