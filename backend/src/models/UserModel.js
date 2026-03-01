const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    },
    mobileNumber: {
        type: Number,
        required: true,
        min: 1000000000,
        max: 9999999999
    },
    password: {
        type: String,
        required: true
    },
    role:{
        enum: ['admin', 'buyer', 'seller'],
        type: String,
        default: 'buyer'
    }
});

module.exports = mongoose.model('User', userSchema);