const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const upload = require('../middleware/upload');
const { authenticate } = require('../middleware/auth');
const { doctorOrAdmin, adminOnly } = require('../middleware/authorize');

// Doctor routes
router
    .route('/')
    .post(authenticate, adminOnly, doctorController.createDoctor)
    .get(doctorController.getAllDoctors);
router
    .route('/:id')
    .get(doctorController.getDoctorById)
    .put(authenticate, adminOnly, doctorController.updateDoctorById)
    .delete(authenticate, adminOnly, doctorController.deleteDoctorById);
router
    .route('/:id/status')
    .patch(authenticate, adminOnly, doctorController.updateDoctorStatus);
router
    .route('/:id/image')
    .post(authenticate, adminOnly, upload.single('image'), doctorController.uploadDoctorImage);

module.exports = router;