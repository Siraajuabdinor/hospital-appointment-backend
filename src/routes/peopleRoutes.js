const express = require('express');
const router = express.Router();
const peopleController = require('../controllers/peopleController');
const { authenticate } = require('../middleware/auth');
const { doctorOrAdmin, adminOnly } = require('../middleware/authorize');

// PUBLIC ROUTES
router.post('/signup', peopleController.createPerson);
router.post('/login', peopleController.loginPerson);

// PROTECTED ROUTES
router
  .route('/')
  .get(authenticate, doctorOrAdmin, peopleController.getAllPeople);

router
  .route('/:id')
  .get(authenticate, doctorOrAdmin, peopleController.getPersonById)
  .put(authenticate, doctorOrAdmin, peopleController.updatePersonById)
  .delete(authenticate, adminOnly, peopleController.deletePersonById);

module.exports = router;