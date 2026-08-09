const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        // Do not exit process if DB fails to connect immediately, just log it.
        // It helps to keep the frontend running even if mongo isn't started yet.
    }
};

module.exports = connectDB;
