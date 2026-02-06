const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const { adminOnly, canModifyProfile } = require('../middleware/authorize');

// User routes
router
    .route('/')
    .post(userController.createUser)
    .get(userController.getAllUsers);
router
    .route('/:id')
    .get(authenticate, canModifyProfile, userController.getUserById)
    .put(authenticate, canModifyProfile, userController.updateUserById)
    .delete(authenticate, adminOnly, userController.deleteUserById);

// Login route
router.post('/login', userController.loginUser);

// Special route for first admin registration (no auth required)
router.post('/register-admin', userController.createFirstAdmin);

module.exports = router;