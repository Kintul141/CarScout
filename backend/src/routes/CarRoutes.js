const router=require('express').Router();
const zodvalidationSchema=require('../middleware/zodValidation');
const carController=require('../controller/CarController');
const { authenticateUser, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/getCar', carController.getCars);
router.get('/compare', carController.compareCars);
router.get('/:id', carController.getCarById);

router.post(
	'/addCar',
	authenticateUser,
	authorizeRoles('seller', 'admin'),
	zodvalidationSchema(carController.createCarSchema),
	carController.createCar
);

router.patch(
	'/updatePrice/:id',
	authenticateUser,
	authorizeRoles('seller'),
	zodvalidationSchema(carController.updateCarPriceSchema),
	carController.updateCarPrice
);

router.put('/updateCar/:id', authenticateUser, authorizeRoles('seller', 'admin'), carController.updateCar);
router.delete('/deleteCar/:id', authenticateUser, authorizeRoles('seller', 'admin'), carController.deleteCar);

module.exports=router;