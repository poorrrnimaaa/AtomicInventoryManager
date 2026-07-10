const mongoose = require('mongoose');

const InventorySchema = new mongoose.Schema({
  product: {
    type: String,
    required: true,
    default: 'Laptop'
  },
  stock: {
    type: Number,
    required: true,
    default: 20
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Inventory', InventorySchema);
