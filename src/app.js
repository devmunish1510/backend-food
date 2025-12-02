const express = require('express');
const cookierParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');

const app = express();
app.use(cookierParser());
app.use(express.json()); // Middleware to parse JSON bodies because server is not eligible to read data.

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/auth', authRoutes);
module.exports = app; 