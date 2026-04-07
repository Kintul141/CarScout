const { z } = require('zod');
const ChatModel = require('../models/ChatModel');

const sendMessageSchema = z.object({
    toUserId: z.string().min(1),
    carId: z.string().optional().nullable(),
    message: z.string().min(1).max(1000)
});

const sendMessage = async (req, res, next) => {
    try {
        const chat = await ChatModel.create({
            fromUserId: req.user._id,
            toUserId: req.body.toUserId,
            carId: req.body.carId || null,
            message: req.body.message
        });

        return res.status(201).json({ success: true, data: chat });
    } catch (error) {
        next(error);
    }
};

const getMyChats = async (req, res, next) => {
    try {
        const { withUserId } = req.query;
        const baseQuery = {
            $or: [
                { fromUserId: req.user._id },
                { toUserId: req.user._id }
            ]
        };

        if (withUserId) {
            baseQuery.$and = [{
                $or: [
                    { fromUserId: withUserId, toUserId: req.user._id },
                    { fromUserId: req.user._id, toUserId: withUserId }
                ]
            }];
        }

        const chats = await ChatModel.find(baseQuery)
            .populate('fromUserId', 'fullname role')
            .populate('toUserId', 'fullname role')
            .populate('carId', 'make model price')
            .sort({ createdAt: 1 });

        return res.status(200).json({ success: true, data: chats });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    sendMessageSchema,
    sendMessage,
    getMyChats
};
