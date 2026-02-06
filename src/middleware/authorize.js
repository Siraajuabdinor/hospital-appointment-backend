// Authorization middleware for role-based access control

// Admin only access
const adminOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required.'
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin privileges required.'
        });
    }

    next();
};

// Doctor or Admin access
const doctorOrAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required.'
        });
    }

    if (!['admin', 'doctor'].includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Doctor or Admin privileges required.'
        });
    }

    next();
};

// Check if user can access specific resource (owner or admin)
const ownerOrAdmin = (resourceUserIdField = 'userId') => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required.'
            });
        }

        // Admin can access everything
        if (req.user.role === 'admin') {
            return next();
        }

        // Check if user is the owner of the resource
        const resourceUserId = req.params[resourceUserIdField] || 
                              req.body[resourceUserIdField] || 
                              req.query[resourceUserIdField];

        if (resourceUserId && resourceUserId.toString() === req.user._id.toString()) {
            return next();
        }

        return res.status(403).json({
            success: false,
            message: 'Access denied. You can only access your own resources.'
        });
    };
};

// Check specific roles
const hasRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required.'
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied. Required roles: ${allowedRoles.join(', ')}`
            });
        }

        next();
    };
};

// Check if user can modify their own profile
const canModifyProfile = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required.'
        });
    }

    const targetUserId = req.params.id || req.params.userId;
    
    // Admin can modify any profile
    if (req.user.role === 'admin') {
        return next();
    }

    // Users can only modify their own profile
    if (targetUserId && targetUserId.toString() === req.user._id.toString()) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: 'Access denied. You can only modify your own profile.'
    });
};

module.exports = {
    adminOnly,
    doctorOrAdmin,
    ownerOrAdmin,
    hasRole,
    canModifyProfile
};
