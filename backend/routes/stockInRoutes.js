const express = require('express');
const router = express.Router();
const {
  addStockIn,
  getStockIn,
} = require('../controllers/stockInController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addStockIn);
router.get('/', protect, getStockIn);

module.exports = router;
