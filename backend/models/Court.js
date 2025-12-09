const mongoose = require('mongoose');

const CourtSchema = new mongoose.Schema({
  name: String,
  type: { type: String, enum: ['indoor', 'outdoor'], default: 'indoor' },
  basePrice: { type: Number, default: 10 }
});

module.exports = mongoose.model('Court', CourtSchema);
