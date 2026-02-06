const Appointment = require('../models/appointmentModel');

// Create a new appointment
exports.createAppointment = async (req, res, next) => {
    try {
        const { p_no, doc_no, date, status, fee } = req.body;

        // 1. Hubi fields-ka muhiimka ah
        if (!p_no || !doc_no || !date || !fee) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // 2. Calculate serial number per doctor per day
        const appointmentDate = new Date(date);
        if (Number.isNaN(appointmentDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: 'Invalid appointment date'
            });
        }

        const startOfDay = new Date(appointmentDate);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(appointmentDate);
        endOfDay.setHours(23, 59, 59, 999);

        const duplicateAppointment = await Appointment.findOne({
            p_no,
            doc_no,
            date: { $gte: startOfDay, $lte: endOfDay }
        });

        if (duplicateAppointment) {
            return res.status(409).json({
                success: false,
                message: 'You already have an appointment with this doctor on this date.'
            });
        }

        const dailyCount = await Appointment.countDocuments({
            doc_no,
            date: { $gte: startOfDay, $lte: endOfDay }
        });

        const serialNumber = dailyCount + 1;

        // 3. Create appointment object
        const appointment = new Appointment({p_no, doc_no, date, status, fee, serialNumber});

        // 4. Save to database
        const savedAppointment = await appointment.save();

        // 5. Return success response
        res.status(201).json({
            success: true,
            message: 'Appointment created successfully',
            data: savedAppointment
        });

    } catch (error) {
        console.error('Error creating appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create appointment',
            error: error.message
        });
    }
};

// Get all appointments
exports.getAllAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find().populate('p_no').populate('doc_no');
        
        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments
        });

    } catch (error) {
        console.error('Error fetching appointments:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch appointments',
            error: error.message
        });
    }
};

// Get appointment by ID
exports.getAppointmentById = async (req, res, next) => {
    try {
        const appointment = await Appointment.findById(req.params.id).populate('p_no').populate('doc_no');
        
        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            success: true,
            data: appointment
        });

    } catch (error) {
        console.error('Error fetching appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch appointment',
            error: error.message
        });
    }
};

// Update appointment
exports.updateAppointment = async (req, res, next) => {
    try {
        const { p_no, doc_no, date, status, fee } = req.body;

        // 1. Hubi fields-ka muhiimka ah
        if (!p_no || !doc_no || !date || !fee) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // 2. Check duplicate appointment for the same patient/doctor/day
        const appointmentDate = new Date(date);
        if (Number.isNaN(appointmentDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: 'Invalid appointment date'
            });
        }

        const startOfDay = new Date(appointmentDate);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(appointmentDate);
        endOfDay.setHours(23, 59, 59, 999);

        const duplicateAppointment = await Appointment.findOne({
            _id: { $ne: req.params.id },
            p_no,
            doc_no,
            date: { $gte: startOfDay, $lte: endOfDay }
        });

        if (duplicateAppointment) {
            return res.status(409).json({
                success: false,
                message: 'You already have an appointment with this doctor on this date.'
            });
        }

        // 3. Update appointment
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            {
                p_no,
                doc_no,
                date,
                status,
                fee
            },
            { new: true, runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Appointment updated successfully',
            data: appointment
        });

    } catch (error) {
        console.error('Error updating appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update appointment',
            error: error.message
        });
    }
};

// Delete appointment
exports.deleteAppointment = async (req, res, next) => {
    try {
        const appointment = await Appointment.findByIdAndDelete(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Appointment deleted successfully'
        });

    } catch (error) {
        console.error('Error deleting appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete appointment',
            error: error.message
        });
    }
};