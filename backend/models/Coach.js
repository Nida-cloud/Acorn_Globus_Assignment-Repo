const mongoose = require('mongoose');

const CoachSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  unavailable: [{ type: Date }]
});

module.exports = mongoose.model('Coach', CoachSchema);
