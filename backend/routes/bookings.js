const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Court = require('../models/Court');
const Coach = require('../models/Coach');
const Equipment = require('../models/Equipment');
const PricingRule = require('../models/PricingRule');

async function checkAvailability(courtId, coachId, startTime, endTime, rackets) {
  const existingCourtBooking = await Booking.findOne({
    court: courtId,
    $or: [
      { startTime: { $lt: endTime, $gte: startTime } },
      { endTime: { $gt: startTime, $lte: endTime } }
    ],
    status: 'confirmed'
  });

  if (existingCourtBooking) return false;

  if (coachId) {
    const existingCoachBooking = await Booking.findOne({
      'resources.coach': coachId,
      $or: [
        { startTime: { $lt: endTime, $gte: startTime } },
        { endTime: { $gt: startTime, $lte: endTime } }
      ],
      status: 'confirmed'
    });
    if (existingCoachBooking) return false;
  }

  if (rackets) {
    const totalBookedRackets = await Booking.aggregate([
      { $match: { startTime: { $lt: endTime }, endTime: { $gt: startTime }, status: 'confirmed' } },
      { $group: { _id: null, count: { $sum: '$resources.rackets' } } }
    ]);
    const booked = totalBookedRackets[0]?.count || 0;
    const totalEquipment = await Equipment.findOne({ name: 'Racket' });
    if (booked + rackets > totalEquipment.totalQuantity) return false;
  }

  return true;
}

async function calculatePrice(courtId, startTime, resources) {
  const court = await Court.findById(courtId);
  const rules = await PricingRule.find();
  let total = court.basePrice;
  let peakHourFee = 0;
  let equipmentFee = 0;

  const hour = startTime.getHours();
  const day = startTime.getDay();

  rules.forEach(rule => {
    if (rule.type === 'peak' && hour >= rule.startHour && hour < rule.endHour) {
      total *= rule.multiplier;
      peakHourFee = total - court.basePrice;
    }
    if (rule.type === 'weekend' && (day === 0 || day === 6)) {
      total += rule.surcharge;
    }
  });

  if (resources.rackets) equipmentFee += resources.rackets * 5;
  if (resources.shoes) equipmentFee += resources.shoes * 3;
  if (resources.coach) equipmentFee += 20;

  total += equipmentFee;

  return {
    basePrice: court.basePrice,
    peakHourFee,
    equipmentFee,
    total
  };
}

router.post('/', async (req, res) => {
  const { user, courtId, startTime, endTime, resources } = req.body;
  const isAvailable = await checkAvailability(courtId, resources.coach, new Date(startTime), new Date(endTime), resources.rackets);
  if (!isAvailable) return res.status(400).json({ message: 'Selected resources not available' });

  const pricingBreakdown = await calculatePrice(courtId, new Date(startTime), resources);

  const booking = new Booking({
    user,
    court: courtId,
    startTime,
    endTime,
    resources,
    pricingBreakdown
  });

  await booking.save();
  res.json(booking);
});

router.get('/', async (req, res) => {
  const bookings = await Booking.find().populate('court').populate('resources.coach');
  res.json(bookings);
});

module.exports = router;
