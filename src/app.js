const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({origin: "http://localhost:5173"}));
if(process.env.NODE_ENV === 'production')
    app.use(morgan('dev'));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const specialityRoutes = require('./routes/specialityRoutes');
const userRoutes = require('./routes/userRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const peopleRoutes = require('./routes/peopleRoutes');
const doctorScheduleRoutes = require('./routes/doctorScheduleRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

// API Routes
app.use('/api/specialties', specialityRoutes);
app.use('/api/users', userRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/people', peopleRoutes);
app.use('/api/doctorSchedules', doctorScheduleRoutes);
app.use('/api/appointments', appointmentRoutes);

//404
app.use((req, res, next) => {
    res.status(404).json({ message: 'Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res
       .status(err.statusCode || 500)
       .json({success: false, message: err.message || 'Server Error!'});
});

module.exports = app;