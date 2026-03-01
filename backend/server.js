const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Running completely in memory, no database connection
console.log('Running in memory-only mode. Data will reset on server restart.');

app.use('/api/auth', require('./routes/auth'));
app.use('/api/resume', require('./routes/resume'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
