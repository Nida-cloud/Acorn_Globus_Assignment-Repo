// models/Equipment.js
const mongoose = require('mongoose');

const EquipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  totalStock: { type: Number, required: true },
  availableStock: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Equipment', EquipmentSchema);
