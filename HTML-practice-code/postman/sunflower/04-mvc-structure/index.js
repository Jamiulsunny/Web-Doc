const express = require('express');

const app = express();

const PORT = 3000;

// Import Middlewares
const logger = require('./middlewares/logger');

const checkAuth = require('./middlewares/checkAuth');

// Import Routes
const userRoutes = require('./routes/userRoutes');

// JSON Middleware
app.use(express.json());

// Global Logger
app.use(logger);

// Home Route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Protected Dashboard
app.get('/dashboard', checkAuth, (req, res) => {
    res.send('Welcome to Dashboard!');
});

// Connect User Routes
app.use('/', userRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});