const router = require('express').Router();
const zodValidation = require('../middleware/zodValidation');
const { authenticateUser, authorizeRoles } = require('../middleware/authMiddleware');
const ChatController = require('../controller/ChatController');

router.get('/my', authenticateUser, ChatController.getMyChats);
router.post(
    '/send',
    authenticateUser,
    authorizeRoles('buyer', 'seller', 'admin'),
    zodValidation(ChatController.sendMessageSchema),
    ChatController.sendMessage
);

module.exports = router;
