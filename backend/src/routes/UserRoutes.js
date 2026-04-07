const router = require('express').Router();
const UserController = require('../controller/UserController');
const zodvalidationSchema = require('../middleware/zodValidation');
const { authenticateUser, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/register', zodvalidationSchema(UserController.registerUserSchema), UserController.registerUser);
router.post('/login', zodvalidationSchema(UserController.loginUserSchema), UserController.loginUser);
router.get('/me', authenticateUser, UserController.getMe);
router.post('/logout', authenticateUser, UserController.logoutUser);

router.get('/alluser', authenticateUser, authorizeRoles('admin'), UserController.showAllUsers);
router.delete('/delete/:id', authenticateUser, authorizeRoles('admin'), UserController.deleteUser);

router.get('/sessions', authenticateUser, authorizeRoles('admin'), UserController.showActiveSessions);
router.delete('/sessions/:sessionId', authenticateUser, authorizeRoles('admin'), UserController.deleteSession);
router.get('/admin/dashboard', authenticateUser, authorizeRoles('admin'), UserController.adminDashboard);

module.exports = router;

