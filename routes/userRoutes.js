const express = require('express');
const router = express.Router();
const { validateUser } = require('../middleware/validationMiddleware');
const userController = require('../controllers/userController');

// GET    /api/users        → Get all users
router.get('/', userController.getAllUsers);

// GET    /api/users/:id    → Get single user
router.get('/:id', userController.getUserById);

// POST   /api/users        → Create a new user
router.post('/', validateUser, userController.createUser);

// PUT    /api/users/:id    → Update a user
router.put('/:id', userController.updateUser);

// DELETE /api/users/:id    → Delete a user
router.delete('/:id', userController.deleteUser);

module.exports = router;
