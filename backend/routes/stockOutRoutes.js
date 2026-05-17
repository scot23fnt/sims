const express = require('express');
const router = express.Router();
const {
  addStockOut,
  getStockOut,
} = require('../controllers/stockOutController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addStockOut);
router.get('/', protect, getStockOut);

module.exports = router;
