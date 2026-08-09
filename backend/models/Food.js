const mongoose = require('mongoose');

const foodSchema = mongoose.Schema({
    id: { type: Number, required: true }, // To match existing frontend id logic
    name: { type: String, required: true },
    description: { type: String },
    price: { type: String, required: true },
    category: { type: String, default: 'General' },
    image: { type: String, required: true },
    rating: { type: Number, default: 0 },
    availability: { type: Boolean, default: true }
}, {
    timestamps: true
});

const Food = mongoose.model('Food', foodSchema);
module.exports = Food;
