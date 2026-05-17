const SparePart = require('../models/SparePart');

const createPart = async (req, res) => {
  try {
    const { name, category, quantity, unitPrice } = req.body;

    const totalPrice = quantity * unitPrice;

    const sparePart = await SparePart.create({
      name,
      category,
      quantity,
      unitPrice,
      totalPrice,
    });

    res.status(201).json(sparePart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getParts = async (req, res) => {
  try {
    const parts = await SparePart.find();
    res.status(200).json(parts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSinglePart = async (req, res) => {
  try {
    const part = await SparePart.findById(req.params.id);

    if (!part) {
      return res.status(404).json({ message: 'Part not found' });
    }

    res.status(200).json(part);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePart = async (req, res) => {
  try {
    const { name, category, quantity, unitPrice } = req.body;

    const totalPrice = quantity * unitPrice;

    const updatedPart = await SparePart.findByIdAndUpdate(
      req.params.id,
      {
        name,
        category,
        quantity,
        unitPrice,
        totalPrice,
      },
      { new: true }
    );

    res.status(200).json(updatedPart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePart = async (req, res) => {
  try {
    await SparePart.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Part deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPart,
  getParts,
  getSinglePart,
  updatePart,
  deletePart,
};
