const express = require('express');
const router = express.Router();
const doctorScheduleController = require('../controllers/doctorScheduleController');
const { authenticate, optionalAuth } = require('../middleware/auth');
const { doctorOrAdmin, adminOnly } = require('../middleware/authorize');

// Doctor schedule routes
router
    .route('/')
    .post(authenticate, doctorOrAdmin, doctorScheduleController.createDoctorSchedule)
    .get(authenticate, doctorOrAdmin, doctorScheduleController.getAllDoctorSchedules);
router
    .route('/:id')
    .get(doctorScheduleController.getDoctorScheduleById)
    .put(authenticate, doctorOrAdmin, doctorScheduleController.updateDoctorSchedule)
    .delete(authenticate, adminOnly, doctorScheduleController.deleteDoctorSchedule);
// Route to get schedules by doctor ID
router
    .route('/doctor/:doctorId')
    .get(optionalAuth, doctorScheduleController.getDoctorSchedulesByDoctorId);

module.exports = router;
