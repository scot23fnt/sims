const StockOut = require('../models/StockOut');
const SparePart = require('../models/SparePart');

const addStockOut = async (req, res) => {
  try {
    const { partId, stockOutQuantity } = req.body;

    const sparePart = await SparePart.findById(partId);

    if (!sparePart) {
      return res.status(404).json({ message: 'Part not found' });
    }

    if (sparePart.quantity < stockOutQuantity) {
      return res.status(400).json({
        message: 'Insufficient stock quantity',
      });
    }

    sparePart.quantity -= stockOutQuantity;
    sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;

    await sparePart.save();

    const stockOutUnitPrice = sparePart.unitPrice;
    const stockOutTotalPrice = stockOutQuantity * stockOutUnitPrice;

    const stockOut = await StockOut.create({
      partId,
      stockOutQuantity,
      stockOutUnitPrice,
      stockOutTotalPrice,
    });

    res.status(201).json(stockOut);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStockOut = async (req, res) => {
  try {
    const stockOut = await StockOut.find().populate('partId');

    res.status(200).json(stockOut);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addStockOut,
  getStockOut,
};
