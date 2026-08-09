const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Food = require('./models/Food');
const connectDB = require('./config/db');
const products = require('../frontend/products.json'); // Read the existing static data

// Load env vars
dotenv.config();

// Connect to DB
connectDB();

const importData = async () => {
    try {
        // Clear out existing data in the foods collection
        await Food.deleteMany();
        
        // Insert the products from products.json
        await Food.insertMany(products);
        
        console.log('Food Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error importing data: ${error.message}`);
        process.exit(1);
    }
};

importData();
