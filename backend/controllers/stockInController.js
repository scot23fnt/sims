const StockIn = require('../models/StockIn');
const SparePart = require('../models/SparePart');

const addStockIn = async (req, res) => {
  try {
    const { partId, stockInQuantity } = req.body;

    const sparePart = await SparePart.findById(partId);

    if (!sparePart) {
      return res.status(404).json({ message: 'Part not found' });
    }

    sparePart.quantity += stockInQuantity;
    sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;

    await sparePart.save();

    const stockIn = await StockIn.create({
      partId,
      stockInQuantity,
    });

    res.status(201).json(stockIn);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStockIn = async (req, res) => {
  try {
    const stockIn = await StockIn.find().populate('partId');

    res.status(200).json(stockIn);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addStockIn,
  getStockIn,
};
