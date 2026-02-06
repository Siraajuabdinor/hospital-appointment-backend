const mongoose = require('mongoose');

const SpecialtySchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: [true, 'Specialty is required' ],
        trim: true
    }
},
    {
        timestamps: true,
        versionKey: false
    }
);


module.exports = mongoose.model('Specialty', SpecialtySchema);