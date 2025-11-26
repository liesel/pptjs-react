import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React app
app.use(express.static(path.join(__dirname, '../dist')));
app.use('/assets', express.static(path.join(__dirname, '../public/assets')));

// API Routes
app.get('/api/slides', (req, res) => {
  try {
    const dataPath = path.join(__dirname, 'data', 'slides-data.json');
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    res.json(data);
  } catch (error) {
    console.error('Error loading slides:', error);
    res.status(500).json({ error: 'Failed to load slides' });
  }
});

app.post('/api/slides', (req, res) => {
  try {
    const { slides, config } = req.body;
    const dataPath = path.join(__dirname, 'data', 'slides-data.json');

    const data = { slides, config };
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

    res.json({ success: true, message: 'Slides saved successfully' });
  } catch (error) {
    console.error('Error saving slides:', error);
    res.status(500).json({ error: 'Failed to save slides' });
  }
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
