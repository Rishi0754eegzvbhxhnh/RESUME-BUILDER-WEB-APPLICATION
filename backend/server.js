const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get('/test', (req, res) => res.json({ message: 'Server is working' }));
app.post('/test-post', (req, res) => res.json({ message: 'POST is working', body: req.body }));

// Running completely in memory, no database connection
console.log('Running in memory-only mode. Data will reset on server restart.');

app.use('/api/auth', require('./routes/auth'));
app.use('/api/resume', require('./routes/resume'));

console.log('Routes loaded successfully');

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
