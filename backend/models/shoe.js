const mongoose = require('mongoose');

const shoeSchema = new mongoose.Schema({
  shoeType: { type: String, required: true },   // e.g. "Sneaker"
  repairType: { type: String, required: true }, // e.g. "Sole replacement"
  cost: { type: Number, required: true }
});

module.exports = mongoose.model('Shoe', shoeSchema);
