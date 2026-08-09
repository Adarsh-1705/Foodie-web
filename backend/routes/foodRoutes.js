const express = require('express');
const router = express.Router();
const { getFoods } = require('../controllers/foodController');

// Route for getting all foods
router.get('/', getFoods);

module.exports = router;
