const express = require('express');
const router = express.Router();
const {
  createPart,
  getParts,
  getSinglePart,
  updatePart,
  deletePart,
} = require('../controllers/sparePartController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createPart);
router.get('/', protect, getParts);
router.get('/:id', protect, getSinglePart);
router.put('/:id', protect, updatePart);
router.delete('/:id', protect, deletePart);

module.exports = router;
