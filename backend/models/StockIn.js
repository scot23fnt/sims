const mongoose = require('mongoose');

const stockInSchema = new mongoose.Schema(
  {
    partId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SparePart',
      required: true,
    },
    stockInQuantity: {
      type: Number,
      required: true,
    },
    stockInDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('StockIn', stockInSchema);
