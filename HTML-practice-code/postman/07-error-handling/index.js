require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

const port = process.env.PORT || 3000;

// JSON Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully!');
    })
    .catch((err) => {
        console.log('MongoDB connection error:', err);
    });

// Home Route
app.get('/', (req, res) => {
    res.send(`
        <h1>Error Handling Project is Running!</h1>
        <p>Don't worry Sunny.</p>
        <p>You are doing good.</p>
        <p>Best of luck!</p>
    `);
});

// User Routes
app.use('/', userRoutes);

// Centralized Error Handler
app.use(errorHandler);

// Start Server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});