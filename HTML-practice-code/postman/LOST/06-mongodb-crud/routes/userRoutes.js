
const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');


// Create User
router.post('/users', userController.createUser);


// Get All Users
router.get('/users', userController.getAllUsers);


// Get User By ID
router.get('/users/:id', userController.getUserById);


// Update User
router.put('/users/:id', userController.updateUser);


// Delete User
router.delete('/users/:id', userController.deleteUser);


// Export Router
module.exports = router;
