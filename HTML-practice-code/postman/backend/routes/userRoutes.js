const express = require('express');
const router = express.Router();
const validateObjectId = require('../middlewares/validateObjectId');
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController');

router.post('/', createUser);
router.get('/', getAllUsers);
router.get('/:id', validateObjectId, getUserById);
router.put('/:id', validateObjectId, updateUser);
router.delete('/:id', validateObjectId, deleteUser);

module.exports = router;