const Doctor = require('../models/doctorModel');
const upload = require('../middleware/upload');
const path = require('path');

// Create a new doctor
exports.createDoctor = async (req, res, next) => {
    try {
        const { fullName, tell, email, image, sex, qualification, experienceYears, status, sp_no } = req.body;

        // 1. Hubi fields-ka muhiimka ah
        if (!fullName || !tell || !email || !sex || !qualification || !experienceYears || !sp_no) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // 2. Hubi email hore u jiro
        const emailExists = await Doctor.findOne({ email });
        if (emailExists) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }



        // 5. Samee user cusub
        const doctor = new Doctor({fullName, tell, email, image, sex, qualification, experienceYears, status, sp_no});

        // 6. Save user
        await doctor.save();

        // 7. Response
        return res.status(200).json({
            success: true,
            message: 'Doctor created successfully',
            data: {
                id: doctor._id,
                fullName: doctor.fullName,
                tell: doctor.tell,
                email: doctor.email,
                status: doctor.status,
                sex: doctor.sex,
                qualification: doctor.qualification,
                experienceYears: doctor.experienceYears,
                sp_no: doctor.sp_no,
                createdAt: doctor.createdAt,
                updatedAt: doctor.updatedAt,
            }
        });

    } catch (error) {
        next(error);
    }
};

//Get all doctors
exports.getAllDoctors = async (req, res, next) => {
    try {
        const doctors = await Doctor.find().populate('sp_no', 'name');
        res.status(200).json({
            success: true,
            data: doctors
        });
    } catch (error) {
        next(error);
    }
};

//Get doctor by id
exports.getDoctorById = async (req, res, next) => {
    try {
        const doctor = await Doctor.findById(req.params.id).populate('sp_no', 'name');
        
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: doctor
        });

    } catch (error) {
        next(error);
    }
};

//update doctor by id
exports.updateDoctorById = async (req, res, next) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Doctor updated successfully',
            data: doctor
        });
    } catch (error) {
        next(error);
    }
};

//delete doctor by id
exports.deleteDoctorById = async (req, res, next) => {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Doctor deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Update doctor status
exports.updateDoctorStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        
        if (!status || (status !== 'active' && status !== 'inactive')) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status. Must be active or inactive'
            });
        }

        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id, 
            { status }, 
            {
                new: true,
                runValidators: true
            }
        );
        
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found'
            });
        }
        
        res.status(200).json({
            success: true,
            message: `Doctor ${status} successfully`,
            data: doctor
        });
    } catch (error) {
        next(error);
    }
};

// Upload doctor image
exports.uploadDoctorImage = async (req, res, next) => {
    try {
        const doctorId = req.params.id;
        
        // Check if doctor exists
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found'
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No image file provided'
            });
        }

        // Create image URL (you can configure this based on your server setup)
        const imageUrl = `/uploads/${req.file.filename}`;
        
        // Update doctor with new image URL
        doctor.image = imageUrl;
        await doctor.save();

        res.status(200).json({
            success: true,
            message: 'Image uploaded successfully',
            imageUrl: imageUrl
        });
    } catch (error) {
        next(error);
    }
};


