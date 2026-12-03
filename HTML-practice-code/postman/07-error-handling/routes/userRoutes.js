const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');

// CREATE
router.post('/users', userController.createUser);

// READ ALL
router.get('/users', userController.getAllUsers);

// READ ONE
router.get('/users/:id', userController.getUserById);

// UPDATE
router.put('/users/:id', userController.updateUser);

// DELETE
router.delete('/users/:id', userController.deleteUser);

module.exports = router;