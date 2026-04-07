const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const userModel = require('../models/UserModel');
const SessionModel = require('../models/SessionModel');
const CarModel = require('../models/CarModel');
const ChatModel = require('../models/ChatModel');
const { JWT_SECRET } = require('../middleware/authMiddleware');

const registerUserSchema = z.object({
    fullname: z.string().min(1, 'Full name is required'),
    email: z.string().email('Invalid email format'),
    mobileNumber: z.string().regex(/^\d{10}$/, 'Mobile must be exactly 10 digits'),
    role: z.enum(['buyer', 'seller']).default('buyer'),
    password: z.string().min(6, 'Password must be at least 6 characters')
});

const loginUserSchema = z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters')
});

const signToken = (user) => jwt.sign(
    { userId: user._id, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
);

const registerUser = async (req, res, next) => {
    try {
        const { fullname, email, mobileNumber, role, password } = req.body;
        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ success: false, message: 'Email already registered' });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            fullname,
            email,
            mobileNumber,
            role,
            password: passwordHash,
        });

        return res.status(201).json({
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
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const token = signToken(user);
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

        await SessionModel.create({
            userId: user._id,
            token,
            role: user.role,
            expiresAt
        });

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                _id: user._id,
                fullname: user.fullname,
                email: user.email,
                mobileNumber: user.mobileNumber,
                role: user.role,
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

const logoutUser = async (req, res, next) => {
    try {
        await SessionModel.findByIdAndUpdate(req.session._id, { isActive: false });
        return res.status(200).json({ success: true, message: 'Logged out successfully' });
    } catch (error) {
        next(error);
    }
};

const getMe = async (req, res) => {
    return res.status(200).json({ success: true, data: req.user });
};

const deleteUser = async (req, res, next) => {
    try {
        const user = await userModel.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        await SessionModel.updateMany({ userId: req.params.id, isActive: true }, { isActive: false });

        return res.status(200).json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        next(error);
    }
};

const showAllUsers = async (req, res, next) => {
    try {
        const users = await userModel.find().select('-password').sort({ createdAt: -1 });
        return res.status(200).json({ success: true, message: 'Users retrieved successfully', data: users });
    } catch (error) {
        next(error);
    }
};

const showActiveSessions = async (req, res, next) => {
    try {
        const role = req.query.role;
        const filter = {
            isActive: true,
            expiresAt: { $gt: new Date() }
        };
        if (role && ['buyer', 'seller'].includes(role)) {
            filter.role = role;
        }

        const sessions = await SessionModel.find(filter)
            .populate('userId', 'fullname email role')
            .sort({ createdAt: -1 });

        return res.status(200).json({ success: true, data: sessions });
    } catch (error) {
        next(error);
    }
};

const deleteSession = async (req, res, next) => {
    try {
        const session = await SessionModel.findByIdAndUpdate(
            req.params.sessionId,
            { isActive: false },
            { new: true }
        );

        if (!session) {
            return res.status(404).json({ success: false, message: 'Session not found' });
        }

        return res.status(200).json({ success: true, message: 'Session revoked' });
    } catch (error) {
        next(error);
    }
};

const adminDashboard = async (req, res, next) => {
    try {
        const [
            totalUsers,
            totalBuyers,
            totalSellers,
            totalCars,
            activeSessions,
            chatCount
        ] = await Promise.all([
            userModel.countDocuments(),
            userModel.countDocuments({ role: 'buyer' }),
            userModel.countDocuments({ role: 'seller' }),
            CarModel.countDocuments(),
            SessionModel.countDocuments({ isActive: true, expiresAt: { $gt: new Date() } }),
            ChatModel.countDocuments()
        ]);

        const latestCars = await CarModel.find().sort({ createdAt: -1 }).limit(8).populate('sellerId', 'fullname email');
        const latestUsers = await userModel.find().select('-password').sort({ createdAt: -1 }).limit(8);

        return res.status(200).json({
            success: true,
            data: {
                summary: {
                    totalUsers,
                    totalBuyers,
                    totalSellers,
                    totalCars,
                    activeSessions,
                    chatCount
                },
                latestCars,
                latestUsers
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUserSchema,
    loginUserSchema,
    registerUser,
    loginUser,
    logoutUser,
    getMe,
    deleteUser,
    showAllUsers,
    showActiveSessions,
    deleteSession,
    adminDashboard
};
