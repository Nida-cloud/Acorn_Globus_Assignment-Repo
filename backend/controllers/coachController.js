const Coach = require('../models/Coach');

exports.getCoaches = async (req, res) => {
  try {
    const coaches = await Coach.find();
    res.json(coaches);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createCoach = async (req, res) => {
  try {
    const { name, hourlyRate, unavailableDates } = req.body;
    const coach = new Coach({ name, hourlyRate, unavailableDates });
    await coach.save();
    res.status(201).json(coach);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.markCoachUnavailable = async (req, res) => {
  try {
    const coach = await Coach.findById(req.params.id);
    if (!coach) return res.status(404).json({ message: 'Coach not found' });

    coach.unavailableDates.push(req.body.date);
    await coach.save();

    res.json(coach);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
