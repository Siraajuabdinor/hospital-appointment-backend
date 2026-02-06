const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); // Hubi inuu halkaan saaran yahay

// Create a new user
exports.createUser = async (req, res, next) => {
    try {
        const { fullName, username, password, role, tell, email, image } = req.body;

        // 1. Hubi fields-ka muhiimka ah
        if (!fullName || !username || !password || !tell || !email) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // 2. Hubi email hore u jiro
        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        // 3. Hubi username hore u jiro
        const usernameExists = await User.findOne({ username });
        if (usernameExists) {
            return res.status(409).json({
                success: false,
                message: 'Username already exists'
            });
        }

        // 4. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 5. Samee user cusub
        const user = new User({fullName, username,password: hashedPassword, role, tell, email, image});

        // 6. Save user
        await user.save();

        // 7. Response
        return res.status(200).json({
            success: true,
            message: 'User created successfully',
            data: {
                id: user._id,
                fullName: user.fullName,
                username: user.username,
                role: user.role,
                email: user.email,
                tell: user.tell,
                status: user.status
            }
        });

    } catch (error) {
        console.error('CREATE USER ERROR 👉', error.message);
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

//Get all users
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

//Get user by id
exports.getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

//update user by id
exports.updateUserById = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
};

//delete user by id
exports.deleteUserById = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        next(error);
    }
}

// Login User
exports.loginUser = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        // 1. Hubi in xogta lasoo geliyay
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Fadlan geli username iyo password'
            });
        }

        // 2. Ka raadi user-ka database-ka (waxaan raacineynaa password-ka maadaama model-ka laga yaabo inuu qarsoonyahay)
        const user = await User.findOne({ username }).select('+password');
        
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Username ama Password waa khalad'
            });
        }

        // 3. Is barbar dhig Password-ka la geliyay iyo kan database-ka ku jira
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Username ama Password waa khalad'
            });
        }

        // 4. Samee JWT Token (Wuxuu isticmaalayaa JWT_SECRET-ka .env ku jira)
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah', // Haddii .env la waayo kan ayuu qaadanayaa
            { expiresIn: '24h' }
        );

        // 5. Dirtidda Response-ka
        res.status(200).json({
            success: true,
            message: 'Si guul leh ayaad u gashay',
            token,
            data: {
                id: user._id,
                fullName: user.fullName,
                username: user.username,
                role: user.role,
                email: user.email
            }
        });

    } catch (error) {
        console.error('LOGIN ERROR:', error.message);
        res.status(500).json({
            success: false,
            message: 'Cillad ayaa dhacday: ' + error.message
        });
    }
};

// Create first admin (special endpoint for initial setup)
exports.createFirstAdmin = async (req, res, next) => {
    try {
        const { fullName, username, password, role, tell, email, image } = req.body;

        // 1. Check if any admin already exists
        const existingAdmin = await User.findOne({ role: 'admin' });
        if (existingAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Admin user already exists. Use regular registration.'
            });
        }

        // 2. Validate required fields
        if (!fullName || !username || !password || !tell || !email) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // 3. Check if email already exists
        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        // 4. Check if username already exists
        const usernameExists = await User.findOne({ username });
        if (usernameExists) {
            return res.status(409).json({
                success: false,
                message: 'Username already exists'
            });
        }

        // 5. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. Create admin user
        const user = new User({
            fullName, 
            username, 
            password: hashedPassword, 
            role: 'admin', // Force admin role
            tell, 
            email, 
            image
        });

        // 7. Save user
        await user.save();

        // 8. Generate JWT token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah',
            { expiresIn: '24h' }
        );

        // 9. Response
        return res.status(201).json({
            success: true,
            message: 'First admin created successfully',
            token,
            data: {
                id: user._id,
                fullName: user.fullName,
                username: user.username,
                role: user.role,
                email: user.email,
                tell: user.tell,
                status: user.status
            }
        });

    } catch (error) {
        console.error('CREATE FIRST ADMIN ERROR 👉', error.message);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



