const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');


// CREATE USER
router.post('/users', userController.createUser);


// GET ALL USERS
router.get('/users', userController.getAllUsers);


// GET SINGLE USER
router.get('/users/:id', userController.getUserById);


// UPDATE USER
router.put('/users/:id', userController.updateUser);


// DELETE USER
router.delete('/users/:id', userController.deleteUser);


module.exports = router;