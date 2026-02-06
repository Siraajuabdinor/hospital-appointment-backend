const mongoose = require('mongoose');

const PeopleSchema = new mongoose.Schema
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
        trim: true
    },
    sex: {
        type: String,
        enum: ['male', 'female'],
        required: [true, 'Sex is required'],
        trim: true
    },
    address: {
        type: String,
        required: [true, 'Address is required'],
        trim: true
    }
},
    {
        timestamps: true,
        versionKey: false
    }
);

module.exports = mongoose.model('People', PeopleSchema);