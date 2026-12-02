
const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');

// POST Route
router.post('/users', userController.createUser);

// PUT Route
router.put('/users', userController.updateUser);

// DELETE Route
router.delete('/users', userController.deleteUser);

// GET Route
router.get('/users/:id', userController.getUserById);

module.exports = router;
