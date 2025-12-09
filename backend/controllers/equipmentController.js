const Equipment = require('../models/Equipment');

exports.getAllEquipment = async (req, res) => {
  try {
    const items = await Equipment.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.createEquipment = async (req, res) => {
  try {
    const { name, totalStock } = req.body;

    if (!name || !totalStock) {
      return res.status(400).json({ message: 'Name and totalStock are required.' });
    }

    const equipment = new Equipment({
      name,
      totalStock,
      availableStock: totalStock
    });

    const saved = await equipment.save();
    res.status(201).json(saved);

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateEquipment = async (req, res) => {
  try {
    const { name, totalStock, availableStock } = req.body;

    const updated = await Equipment.findByIdAndUpdate(
      req.params.id,
      { name, totalStock, availableStock },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteEquipment = async (req, res) => {
  try {
    const deleted = await Equipment.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    res.json({ message: 'Equipment deleted successfully' });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
