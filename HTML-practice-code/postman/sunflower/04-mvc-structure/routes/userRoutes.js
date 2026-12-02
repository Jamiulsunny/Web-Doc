const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');

// Create User
router.post('/users', userController.createUser);

// Update User
router.put('/users', userController.updateUser);

// Delete User
router.delete('/users', userController.deleteUser);

// Get User by ID
router.get('/users/:id', userController.getUserById);

module.exports = router;