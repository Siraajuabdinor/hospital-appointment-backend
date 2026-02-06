const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Authentication middleware - verifies JWT token
const authenticate = async (req, res, next) => {
    try {
        // 1. Check if token exists in headers
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.'
            });
        }

        // 2. Extract token from header
        const token = authHeader.split(' ')[1];

        // 3. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah');

        // 4. Find user in database
        const user = await User.findById(decoded.id).select('-password');
        
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid token. User not found.'
            });
        }

        // 5. Check if user is active
        if (user.status !== 'active') {
            return res.status(401).json({
                success: false,
                message: 'Account is deactivated.'
            });
        }

        // 6. Add user to request object
        req.user = user;
        next();

    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                message: 'Invalid token.'
            });
        } else if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token expired.'
            });
        }

        console.error('Authentication error:', error);
        return res.status(500).json({
            success: false,
            message: 'Authentication failed.'
        });
    }
};

// Optional authentication - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return next(); // Continue without authentication
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah');
        const user = await User.findById(decoded.id).select('-password');
        
        if (user && user.status === 'active') {
            req.user = user;
        }
        
        next();

    } catch (error) {
        // For optional auth, we don't fail on errors
        next();
    }
};

module.exports = {
    authenticate,
    optionalAuth
};
