const mongoose = require('mongoose');
const { ObjectId } = mongoose.Schema.Types;

const BookingSchema = new mongoose.Schema({
  user: { type: String, required: true },
  court: { type: ObjectId, ref: 'Court', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  resources: {
    rackets: { type: Number, default: 0 },
    shoes: { type: Number, default: 0 },
    coach: { type: ObjectId, ref: 'Coach' }
  },
  status: { type: String, enum: ['confirmed', 'cancelled', 'waitlist'], default: 'confirmed' },
  pricingBreakdown: {
    basePrice: Number,
    peakHourFee: Number,
    equipmentFee: Number,
    total: Number
  }
});

module.exports = mongoose.model('Booking', BookingSchema);
