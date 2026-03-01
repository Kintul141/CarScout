const CarSchema = require('../models/CarModel')
const cloudinaryUtils = require('../utils/cloudinaryUtils')

const createCar = async (req, res) => {
    console.log(req.body)
    console.log(req.file)
    const cloudinaryResponse = await cloudinaryUtils.uploadToCloud(req.file.path);
    const car = await CarSchema.create({...req.body, photo: cloudinaryResponse.secure_url})
    res.json({
        message: "Car added successfully..:>",
        data: car
    })
}

const getCar = async (req, res) => {
    const cars = await CarSchema.find()
    res.json({
        message: "Car fetched successfully..:>",
        data: cars
    })
}

const deleteCar = async (req, res) => {
    const carId = req.params.id
    await CarSchema.findByIdAndDelete(carId)
    res.json({
        message: "Car deleted successfully..:>"
    })
}

const updateCar = async (req, res) => {
    const carId = req.params.id
    const updatedCar = await CarSchema.findByIdAndUpdate(carId, req.body, { new: true })
    res.json({
        message: "Car updated successfully..:>",
        data: updatedCar
    })
}

module.exports = {
    createCar, getCar, deleteCar, updateCar
}