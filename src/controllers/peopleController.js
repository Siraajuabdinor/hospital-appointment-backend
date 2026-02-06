const People = require('../models/peopleModel');
const jwt = require('jsonwebtoken');

// Create a new person
exports.createPerson = async (req, res, next) => {
    try {
        const { fullName, username, password, tell, email, sex, address } = req.body;

        // 1. Hubi fields-ka muhiimka ah
        if (!fullName || !username || !password || !tell || !email || !sex || !address) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // 2. Hubi username hore u jiro
        const usernameExists = await People.findOne({ username });
        if (usernameExists) {
            return res.status(409).json({
                success: false,
                message: 'Username already exists'
            });
        }

        // 3. Samee user cusub
        const person = new People({fullName, username, password, tell, email, sex, address});

        // 4. Save user
        await person.save();

        // 5. Response
        return res.status(200).json({
            success: true,
            message: 'Person created successfully',
            data: person
        });
    } catch (error) {
        console.error('Error creating person:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// Person login
exports.loginPerson = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        // 1. Hubi fields-ka muhiimka ah
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username and password are required'
            });
        }

        // 2. Raadi person-ka username-ka
        const person = await People.findOne({ username });
        if (!person) {
            return res.status(401).json({
                success: false,
                message: 'Username or password is incorrect'
            });
        }

        // 3. Hubi password-ka (plain text comparison sida userController)
        if (person.password !== password) {
            return res.status(401).json({
                success: false,
                message: 'Username or password is incorrect'
            });
        }

        // 4. Samee JWT Token
        const token = jwt.sign(
            { id: person._id, username: person.username },
            process.env.JWT_SECRET || 'fure_sir_ah_oo_default_ah',
            { expiresIn: '24h' }
        );

        // 5. Response
        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            data: {
                id: person._id,
                fullName: person.fullName,
                username: person.username,
                email: person.email,
                tell: person.tell,
                sex: person.sex,
                address: person.address
            }
        });
    } catch (error) {
        console.error('Error during person login:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// Get all people
exports.getAllPeople = async (req, res, next) => {
    try {
        const people = await People.find();
        return res.status(200).json({
            success: true,
            data: people
        });
    } catch (error) {
        next(error);
    }
};

// Get person by ID
exports.getPersonById = async (req, res, next) => {
    try {
        const person = await People.findById(req.params.id);
        if (!person) {
            return res.status(404).json({
                success: false,
                message: 'Person not found'
            });
        }
        return res.status(200).json({
            success: true,
            data: person
        });
    } catch (error) {
        next(error);
    }
};

// Update person
exports.updatePersonById = async (req, res, next) => {
    try {
        const person = await People.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!person) {
            return res.status(404).json({
                success: false,
                message: 'Person not found'
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Person updated successfully',
            data: person
        });
    } catch (error) {
        console.error('Error updating person:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// Delete person
exports.deletePersonById = async (req, res, next) => {
    try {
        const person = await People.findByIdAndDelete(req.params.id);
        if (!person) {
            return res.status(404).json({
                success: false,
                message: 'Person not found'
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Person deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
