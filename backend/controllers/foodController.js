const Food = require('../models/Food');

// @desc    Fetch all foods
// @route   GET /api/foods
// @access  Public
const getFoods = async (req, res) => {
    try {
        const foods = await Food.find({});
        res.json(foods);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error: Could not fetch foods' });
    }
};

module.exports = { getFoods };
