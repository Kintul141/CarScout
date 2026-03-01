const router=require('express').Router();
const zodvalidationSchema=require('../middleware/zodValidation');
const carController=require('../controller/CarController');

router.post('/addCar', carController.createCar);
router.get('/getCar', carController.getCar);
router.delete('/deleteCar/:id', carController.deleteCar);
router.put('/updateCar/:id', carController.updateCar);

module.exports=router;