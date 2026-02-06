const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema
({
    p_no: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'People',
        required: true
    },
    doc_no: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'completed', 'cancelled', 'walk-in'],
        default: 'pending'
    },
    fee: {
        type: Number,
        required: true
    },
    serialNumber: {
        type: Number,
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
});

module.exports = mongoose.model('Appointment', appointmentSchema);