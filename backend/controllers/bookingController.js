const Booking = require('../models/Booking');
const Court = require('../models/Court');
const Coach = require('../models/Coach');
const Equipment = require('../models/Equipment');
const PricingRule = require('../models/PricingRule');
const { calculateTotal } = require('../utils/priceCalculator');

// Check overlapping bookings
function overlaps(start, end, bookings) {
  return bookings.some(b => start < b.endTime && end > b.startTime);
}

exports.createBooking = async (req, res) => {
  try {
    const { userId, courtId, coachId, equipment = [], startTime, endTime } = req.body;
    const start = new Date(startTime);
    const end = new Date(endTime);

    // 1. Validate court availability
    const courtBookings = await Booking.find({ court: courtId, status: 'confirmed' });
    if (overlaps(start, end, courtBookings)) {
      return res.status(400).json({ message: 'Court unavailable' });
    }

    // 2. Validate coach availability
    if (coachId) {
      const coachBookings = await Booking.find({
        'resources.coach': coachId,
        status: 'confirmed'
      });

      if (overlaps(start, end, coachBookings)) {
        return res.status(400).json({ message: 'Coach unavailable' });
      }
    }

    // 3. Validate equipment stock
    for (const item of equipment) {
      const eqData = await Equipment.findById(item.id);
      const booked = await Booking.aggregate([
        { $match: { status: 'confirmed' } },
        {
          $group: {
            _id: null,
            totalUsed: { $sum: `$resources.${eqData.name}` }
          }
        }
      ]);

      const used = booked[0]?.totalUsed || 0;
      if (used + item.qty > eqData.totalStock) {
        return res.status(400).json({ message: `${eqData.name} stock insufficient` });
      }
    }

    // 4. Pricing
    const court = await Court.findById(courtId);
    const rules = await PricingRule.find();
    const equipmentCost = equipment.reduce((sum, item) => sum + item.price * item.qty, 0);

    const totalPrice = calculateTotal(court.basePrice, rules, start, equipmentCost);

    // 5. Save booking
    const booking = await Booking.create({
      user: userId,
      court: courtId,
      startTime,
      endTime,
      resources: {
        coach: coachId,
        ...equipment.reduce((acc, e) => ({ ...acc, [e.name]: e.qty }), {})
      },
      pricingBreakdown: {
        basePrice: court.basePrice,
        equipmentFee: equipmentCost,
        total: totalPrice
      }
    });

    res.status(201).json(booking);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
