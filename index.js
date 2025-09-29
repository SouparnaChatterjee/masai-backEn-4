const express = require('express');
const getFileInfo = require('./fileinfo');
const parseUrl = require('./urlparser');

const app = express();
const PORT = 3000;

// Test route
app.get('/test', (req, res) => res.send('Test route is working!'));

// /fileinfo route
app.get('/fileinfo', (req, res) => {
  const { filepath } = req.query;
  if (!filepath) return res.status(400).json({ error: 'filepath query param is required' });
  try {
    const info = getFileInfo(filepath);
    res.json(info);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// /parseurl route
app.get('/parseurl', (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: 'url query param is required' });
  try {
    const parsed = parseUrl(url);
    res.json(parsed);
  } catch {
    res.status(400).json({ error: 'Invalid URL' });
  }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
