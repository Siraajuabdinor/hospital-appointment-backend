const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (payload, expiresIn = '24h') => {
    return jwt.sign(
        payload,
        process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah',
        { expiresIn }
    );
};

// Generate refresh token (longer lasting)
const generateRefreshToken = (payload) => {
    return jwt.sign(
        payload,
        process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah',
        { expiresIn: '7d' }
    );
};

// Verify token
const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah');
};

// Verify refresh token
const verifyRefreshToken = (token) => {
    return jwt.verify(
        token, 
        process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah'
    );
};

// Decode token without verification (for debugging)
const decodeToken = (token) => {
    return jwt.decode(token);
};

// Check if token will expire soon (within next 30 minutes)
const willExpireSoon = (token) => {
    try {
        const decoded = jwt.decode(token);
        if (!decoded || !decoded.exp) {
            return true; // Treat as expired if we can't decode
        }

        const currentTime = Math.floor(Date.now() / 1000);
        const thirtyMinutes = 30 * 60; // 30 minutes in seconds
        
        return (decoded.exp - currentTime) < thirtyMinutes;
    } catch (error) {
        return true; // Treat as expired if there's an error
    }
};

// Get token expiration time
const getTokenExpiration = (token) => {
    try {
        const decoded = jwt.decode(token);
        return decoded ? decoded.exp : null;
    } catch (error) {
        return null;
    }
};

// Create token payload from user
const createTokenPayload = (user) => {
    return {
        id: user._id,
        role: user.role,
        username: user.username,
        email: user.email
    };
};

// Extract token from Authorization header
const extractTokenFromHeader = (authHeader) => {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null;
    }
    return authHeader.split(' ')[1];
};

module.exports = {
    generateToken,
    generateRefreshToken,
    verifyToken,
    verifyRefreshToken,
    decodeToken,
    willExpireSoon,
    getTokenExpiration,
    createTokenPayload,
    extractTokenFromHeader
};
