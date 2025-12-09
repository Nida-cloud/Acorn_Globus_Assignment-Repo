const Court = require('../models/Court');

exports.getCourts = async (req, res) => {
  try {
    const courts = await Court.find();
    res.json(courts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createCourt = async (req, res) => {
  try {
    const { name, type, basePrice } = req.body;
    const court = new Court({ name, type, basePrice });
    await court.save();
    res.status(201).json(court);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateCourt = async (req, res) => {
  try {
    const court = await Court.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(court);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteCourt = async (req, res) => {
  try {
    await Court.findByIdAndDelete(req.params.id);
    res.json({ message: 'Court removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
