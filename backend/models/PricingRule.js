const mongoose = require('mongoose');

const PricingRuleSchema = new mongoose.Schema({
  name: String,
  type: { type: String, enum: ['peak', 'weekend', 'holiday'] },
  startHour: Number, 
  endHour: Number,   
  multiplier: Number, 
  surcharge: Number   
});

module.exports = mongoose.model('PricingRule', PricingRuleSchema);
