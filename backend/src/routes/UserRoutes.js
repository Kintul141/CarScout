const router = require('express').Router();
const UserController = require('../controller/UserController');
const zodvalidationSchema = require('../middleware/zodValidation');

router.post('/register', zodvalidationSchema(UserController.registerUserSchema), UserController.registerUser);
router.post('/login', zodvalidationSchema(UserController.loginUserSchema), UserController.loginUser);
router.delete('/delete/:id', UserController.deleteUser);
router.get('/alluser', UserController.showAllUsers);

module.exports = router;

