const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema
({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true
    },
    tell: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true
    },
    sex: {
        type: String,
        enum: ['male', 'female'],
        required: true
    },

    qualification: {
        type: String,
        trim: true
    },
    experienceYears: {
        type: Number,
        min: 0,
        default: 0
    },

    bio: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        trim: true
    },

    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },

    // ✅ FOREIGN KEY
    sp_no: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Specialty',   // Waa inuu la mid noqdaa model name-ka
        required: true
    },
},
    {
        timestamps: true,
        versionKey: false
    }
);

module.exports = mongoose.model('Doctor', DoctorSchema);