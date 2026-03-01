const userModel = require('../models/UserModel');
const { z } = require('zod');

const registerUserSchema = z.object({
    fullname: z.string().min(1, 'Full name is required'),
    email: z.string().email('Invalid email format'),
    mobileNumber: z.string().regex(/^\d{10}$/, 'Mobile must be exactly 10 digits'),
    role: z.enum(['buyer', 'seller', 'admin']).default('buyer'),
    password: z.string().min(6, 'Password must be at least 6 characters')
});

const loginUserSchema = z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters')
});

const registerUser = async (req, res, next) => {
    try {
        const { fullname, email, mobileNumber, role, password } = req.body;
        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email already registered'
            });
        }


        const user = await userModel.create({
            fullname,
            email,
            mobileNumber,
            role,
            password,
        });

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                _id: user._id,
                fullname: user.fullname,
                email: user.email,
                mobileNumber: user.mobileNumber,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
};

const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await user.password === password; // In production, use bcrypt to compare hashed passwords
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                _id: user._id,
                fullname: user.fullname,
                email: user.email,
                mobileNumber: user.mobileNumber,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res) => {
    const user = await userModel.findByIdAndDelete(req.params.id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    } else {
        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    }
};

const showAllUsers = async (req, res) => {
    const users = await userModel.find();
    res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: users
    });
};

module.exports = { registerUserSchema, loginUserSchema, registerUser, loginUser, deleteUser, showAllUsers };