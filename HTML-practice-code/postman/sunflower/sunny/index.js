
const express = require('express');

const app = express();

const PORT = 3000;

// Middleware imports
const logger = require('./middlewares/logger');
const checkAuth = require('./middlewares/checkAuth');

// Routes import
const userRoutes = require('./routes/userRoutes');

// JSON Middleware
app.use(express.json());

// Logger Middleware
app.use(logger);

// Home Route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Dashboard Route
app.get('/dashboard', checkAuth, (req, res) => {
    res.send('Welcome to Dashboard!');
});

// Connect User Routes
app.use('/', userRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
