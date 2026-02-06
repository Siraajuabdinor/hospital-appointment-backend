const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { authenticate } = require('../middleware/auth');
const { doctorOrAdmin, adminOnly } = require('../middleware/authorize');

// Appointment routes
router
    .route('/')
    .post(appointmentController.createAppointment)
    .get(appointmentController.getAllAppointments);
router
    .route('/:id')
    .get(appointmentController.getAppointmentById)
    .put(authenticate, doctorOrAdmin, appointmentController.updateAppointment)
    .delete(authenticate, adminOnly, appointmentController.deleteAppointment);

module.exports = router;