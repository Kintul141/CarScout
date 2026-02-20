const mongoose = require('mongoose');

const dbConnection = async () => {
        await mongoose.connect('mongodb://localhost:27017/mydatabase').then(() => {
            console.log('Connected to MongoDB');
        }
        ).catch((err) => {
            console.error('Error connecting to MongoDB', err);
        }
        );
}

module.exports = {dbConnection};

