const Specialty = require('../models/specialtyModel');

// Create a new specialty
exports.createSpecialty = async (req, res, next) => {
    try {
        const { name } = req.body;
        const existingSpecialty = await Specialty.findOne({ name });
        if(existingSpecialty){
            return res.status(400).json({
                success: false,
                message: 'Specialty already exists'
            });
        }

       const specialty = await Specialty.create(req.body);
       res.status(201).json({
        success: true,
        message: 'Specialty created successfully',
        data: specialty
       })
    } catch (error) {
        next(error);
    }
}

// Get all specialties
exports.getSpecialties = async (req, res, next) => {
    try {
        const specialties = await Specialty.find();
        res.status(200).json({
            success: true,
            data: specialties
        });
    } catch (error) {
        next(error);
    }
}

// Get a single specialty by ID
exports.getSpecialtyById = async (req, res, next) => {
    try {
        const specialty = await Specialty.findById(req.params.id);
        if (!specialty) {
            return res.status(404).json({
                success: false,
                message: 'Specialty not found'
            });
        }
        res.status(200).json({
            success: true,
            data: specialty
        });
    } catch (error) {
        next(error);
    }
}

// Update a specialty by ID
exports.updateSpecialty = async (req, res, next) => {
    try {
        const specialty = await Specialty.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!specialty) {
            return res.status(404).json({
                success: false,
                message: 'Specialty not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Specialty updated successfully',
            data: specialty
        });
    } catch (error) {
        next(error);
    }
}

// Delete a specialty by ID
exports.deleteSpecialty = async (req, res, next) => {
    try {
        const specialty = await Specialty.findByIdAndDelete(req.params.id);
        if (!specialty) {
            return res.status(404).json({
                success: false,
                message: 'Specialty not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Specialty deleted successfully'
        });
    } catch (error) {
        next(error);
    }
}