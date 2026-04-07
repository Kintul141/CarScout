const jwt = require('jsonwebtoken');
const SessionModel = require('../models/SessionModel');
const UserModel = require('../models/UserModel');

const JWT_SECRET = process.env.JWT_SECRET || 'carscout_dev_secret';

const authenticateUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);

        const session = await SessionModel.findOne({
            token,
            userId: decoded.userId,
            isActive: true,
            expiresAt: { $gt: new Date() }
        });

        if (!session) {
            return res.status(401).json({ success: false, message: 'Session expired or invalid' });
        }

        const user = await UserModel.findById(decoded.userId).select('-password');
        if (!user) {
            return res.status(401).json({ success: false, message: 'User not found' });
        }

        req.user = user;
        req.session = session;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
};

const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ success: false, message: 'Forbidden' });
        }
        next();
    };
};

module.exports = { authenticateUser, authorizeRoles, JWT_SECRET };
