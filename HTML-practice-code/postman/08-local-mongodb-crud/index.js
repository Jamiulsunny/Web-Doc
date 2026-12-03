require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const userRoutes = require('./routes/userRoutes');

const app = express();

const port = process.env.PORT || 3000;


// JSON Middleware
app.use(express.json());


// Logger Middleware
app.use(logger);


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {

        console.log('MongoDB connected successfully!');

    })
    .catch((err) => {

        console.log('MongoDB connection error:', err.message);

    });


// Home Route
app.get('/', (req, res) => {

    res.send('Local MongoDB CRUD Project Running!');

});


// User Routes
app.use('/', userRoutes);


// Centralized Error Handler
app.use(errorHandler);


// Start Server
app.listen(port, () => {

    console.log(`Server is running on http://localhost:${port}`);

});