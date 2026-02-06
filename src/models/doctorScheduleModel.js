const mongoose = require('mongoose');

const doctorScheduleSchema = new mongoose.Schema
({
    doc_no: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: [true, 'Doctor number is required']
    },
    Day: {
        type: String,
        required: [true, 'Day is required'],
        trim: true
    },
    startTime: {
        type: String,
        required: [true, 'Start time is required'],
        trim: true
    },
    endTime: {
        type: String,
        required: [true, 'End time is required'],
        trim: true
    },
    maxAppointments: {
        type: Number,
        trim: true
    }

},
    {
        timestamps: true,
        versionKey: false
    }
)

module.exports = mongoose.model('DoctorSchedule', doctorScheduleSchema)