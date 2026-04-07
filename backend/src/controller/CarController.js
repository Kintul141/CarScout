const { z } = require('zod');
const CarModel = require('../models/CarModel');

const createCarSchema = z.object({
    make: z.string().min(1),
    model: z.string().min(1),
    year: z.coerce.number().int().min(1980).max(2100),
    mileage: z.coerce.number().min(0),
    vin: z.string().min(5),
    price: z.coerce.number().positive(),
    description: z.string().min(5),
    photos: z.array(z.string()).optional().default([]),
    location: z.string().optional().default(''),
    fuelType: z.string().optional().default(''),
    transmission: z.string().optional().default(''),
    conditionReport: z.object({
        engineStatus: z.string().optional().default(''),
        hasAccidents: z.boolean().optional().default(false)
    }).optional().default({ engineStatus: '', hasAccidents: false })
});

const updateCarPriceSchema = z.object({
    price: z.coerce.number().positive(),
    isAvailable: z.boolean().optional()
});

const createCar = async (req, res, next) => {
    try {
        const payload = req.body;
        const carCount = await CarModel.countDocuments();

        const car = await CarModel.create({
            ...payload,
            carId: carCount + 1,
            sellerId: req.user._id
        });

        return res.status(201).json({ success: true, message: 'Car added successfully', data: car });
    } catch (error) {
        next(error);
    }
};

const getCars = async (req, res, next) => {
    try {
        const { search = '', sellerId } = req.query;
        const query = {};

        if (sellerId) {
            query.sellerId = sellerId;
        }

        if (search.trim()) {
            const regex = new RegExp(search.trim(), 'i');
            query.$or = [{ make: regex }, { model: regex }, { vin: regex }, { location: regex }];
        }

        const cars = await CarModel.find(query)
            .populate('sellerId', 'fullname email mobileNumber')
            .sort({ createdAt: -1 });

        return res.status(200).json({ success: true, data: cars });
    } catch (error) {
        next(error);
    }
};

const getCarById = async (req, res, next) => {
    try {
        const car = await CarModel.findById(req.params.id).populate('sellerId', 'fullname email mobileNumber');
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }
        return res.status(200).json({ success: true, data: car });
    } catch (error) {
        next(error);
    }
};

const compareCars = async (req, res, next) => {
    try {
        const ids = (req.query.ids || '').split(',').map((id) => id.trim()).filter(Boolean);
        if (ids.length < 2) {
            return res.status(400).json({ success: false, message: 'Provide at least 2 car ids' });
        }

        const cars = await CarModel.find({ _id: { $in: ids } }).populate('sellerId', 'fullname email');
        return res.status(200).json({ success: true, data: cars });
    } catch (error) {
        next(error);
    }
};

const deleteCar = async (req, res, next) => {
    try {
        const car = await CarModel.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }

        const isAdmin = req.user.role === 'admin';
        const isSellerOwner = req.user.role === 'seller' && String(car.sellerId) === String(req.user._id);

        if (!isAdmin && !isSellerOwner) {
            return res.status(403).json({ success: false, message: 'Not allowed to delete this car' });
        }

        await CarModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ success: true, message: 'Car deleted successfully' });
    } catch (error) {
        next(error);
    }
};

const updateCar = async (req, res, next) => {
    try {
        const car = await CarModel.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }

        const isAdmin = req.user.role === 'admin';
        const isSellerOwner = req.user.role === 'seller' && String(car.sellerId) === String(req.user._id);

        if (!isAdmin && !isSellerOwner) {
            return res.status(403).json({ success: false, message: 'Not allowed to modify this car' });
        }

        const updatedCar = await CarModel.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('sellerId', 'fullname email mobileNumber');
        return res.status(200).json({ success: true, message: 'Car updated successfully', data: updatedCar });
    } catch (error) {
        next(error);
    }
};

const updateCarPrice = async (req, res, next) => {
    try {
        const car = await CarModel.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }

        if (req.user.role !== 'seller' || String(car.sellerId) !== String(req.user._id)) {
            return res.status(403).json({ success: false, message: 'Only seller owner can change price' });
        }

        const updatedCar = await CarModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        return res.status(200).json({ success: true, message: 'Price updated', data: updatedCar });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createCarSchema,
    updateCarPriceSchema,
    createCar,
    getCars,
    getCarById,
    compareCars,
    deleteCar,
    updateCar,
    updateCarPrice
};
