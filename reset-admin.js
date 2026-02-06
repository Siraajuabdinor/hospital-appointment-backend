const mongoose = require('mongoose');
const User = require('./src/models/userModel');
require('dotenv').config();

const resetAdmin = async () => {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hospital_management');
        console.log('Connected to MongoDB');

        // Delete all admin users
        await User.deleteMany({ role: 'admin' });
        console.log('Deleted all admin users');

        // Create new admin user
        const bcrypt = require('bcryptjs');
        const hashedPassword = await bcrypt.hash('admin123', 10);
        
        const admin = new User({
            fullName: 'System Administrator',
            username: 'admin',
            password: hashedPassword,
            role: 'admin',
            email: 'admin@hospital.com',
            tell: '+252612345678'
        });

        await admin.save();
        console.log('Created new admin user');
        console.log('Username: admin');
        console.log('Password: admin123');

        mongoose.connection.close();
        console.log('Database connection closed');

    } catch (error) {
        console.error('Error:', error);
        mongoose.connection.close();
    }
};

resetAdmin();
