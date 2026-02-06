const express = require('express');
const router = express.Router();
const specialityController = require('../controllers/specialityController');
const { authenticate } = require('../middleware/auth');
const { doctorOrAdmin, adminOnly } = require('../middleware/authorize');

// Speciality routes
router
    .route('/')
    .post(authenticate, adminOnly, specialityController.createSpecialty)
    .get(authenticate, doctorOrAdmin, specialityController.getSpecialties);
router
    .route('/:id')
    .get(authenticate, doctorOrAdmin, specialityController.getSpecialtyById)
    .put(authenticate, adminOnly, specialityController.updateSpecialty)
    .delete(authenticate, adminOnly, specialityController.deleteSpecialty);

module.exports = router;