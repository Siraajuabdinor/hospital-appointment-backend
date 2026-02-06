const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema
({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true
    },
    username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        trim: true,
        select: false
    },
    role: {
        type: String,
        enum: ['admin', 'doctor'],
        default: 'doctor'
    },
    tell: {
        type: String,
        required: [true, 'Tell is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        unique: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
    image: {
        type: String,
        trim: true
    }
},
    {
        timestamps: true,
        versionKey: false
    }
)

module.exports = mongoose.model('User', UserSchema);