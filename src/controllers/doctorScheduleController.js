const DoctorSchedule = require('../models/doctorScheduleModel');

// Create a new doctor schedule
exports.createDoctorSchedule = async (req, res, next) => {
    try {
        const { doc_no, Day, startTime, endTime, maxAppointments } = req.body;

        // 1. Hubi fields-ka muhiimka ah
        if (!doc_no || !Day || !startTime || !endTime) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // 2. Create doctor schedule
        const doctorSchedule = await DoctorSchedule.create({
            doc_no,
            Day,
            startTime,
            endTime,
            maxAppointments
        });

        res.status(201).json({
            success: true,
            message: 'Doctor schedule created successfully',
            data: doctorSchedule
        });
    } catch (error) {
        next(error);
    }
};

// Get all doctor schedules
exports.getAllDoctorSchedules = async (req, res, next) => {
    try {
        const doctorSchedules = await DoctorSchedule.find().populate('doc_no', 'fullName');

        res.status(200).json({
            success: true,
            message: 'Doctor schedules retrieved successfully',
            data: doctorSchedules
        });
    } catch (error) {
        next(error);
    }
};

// Get doctor schedule by ID
exports.getDoctorScheduleById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const doctorSchedule = await DoctorSchedule.findById(id).populate('doc_no', 'fullName');

        if (!doctorSchedule) {
            return res.status(404).json({
                success: false,
                message: 'Doctor schedule not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Doctor schedule retrieved successfully',
            data: doctorSchedule
        });
    } catch (error) {
        next(error);
    }
};

// Update doctor schedule
exports.updateDoctorSchedule = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { doc_no, Day, startTime, endTime, maxAppointments } = req.body;

        // 1. Hubi doctor schedule
        const doctorSchedule = await DoctorSchedule.findById(id);
        if (!doctorSchedule) {
            return res.status(404).json({
                success: false,
                message: 'Doctor schedule not found'
            });
        }

        // 2. Update doctor schedule
        doctorSchedule.doc_no = doc_no || doctorSchedule.doc_no;
        doctorSchedule.Day = Day || doctorSchedule.Day;
        doctorSchedule.startTime = startTime || doctorSchedule.startTime;
        doctorSchedule.endTime = endTime || doctorSchedule.endTime;
        doctorSchedule.maxAppointments = maxAppointments || doctorSchedule.maxAppointments;

        await doctorSchedule.save();

        res.status(200).json({
            success: true,
            message: 'Doctor schedule updated successfully',
            data: doctorSchedule
        });
    } catch (error) {
        next(error);
    }
};

// Get doctor schedules by doctor ID
exports.getDoctorSchedulesByDoctorId = async (req, res, next) => {
    try {
        const { doctorId } = req.params;
        const doctorSchedules = await DoctorSchedule.find({ doc_no: doctorId }).populate('doc_no', 'fullName');

        if (!doctorSchedules || doctorSchedules.length === 0) {
            return res.status(200).json({
                success: true,
                message: 'No schedules found for this doctor',
                data: []
            });
        }

        res.status(200).json({
            success: true,
            message: 'Doctor schedules retrieved successfully',
            data: doctorSchedules
        });
    } catch (error) {
        next(error);
    }
};

// Delete doctor schedule
exports.deleteDoctorSchedule = async (req, res, next) => {
    try {
        const { id } = req.params;
        const doctorSchedule = await DoctorSchedule.findByIdAndDelete(id);

        if (!doctorSchedule) {
            return res.status(404).json({
                success: false,
                message: 'Doctor schedule not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Doctor schedule deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
