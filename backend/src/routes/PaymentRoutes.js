const router = require('express').Router();
const { authenticateUser, authorizeRoles } = require('../middleware/authMiddleware');
const PaymentController = require('../controller/PaymentController');

router.post('/create-order', authenticateUser, authorizeRoles('buyer'), PaymentController.createOrder);
router.post('/verify', authenticateUser, authorizeRoles('buyer'), PaymentController.verifyPayment);

module.exports = router;
