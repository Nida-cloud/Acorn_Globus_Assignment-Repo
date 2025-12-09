const express = require('express');
const router = express.Router();
const Court = require('../models/Court');

router.get('/', async (req, res) => {
  const courts = await Court.find();
  res.json(courts);
});

router.post('/admin/courts', async (req, res) => {
  const court = new Court(req.body);
  await court.save();
  res.json(court);
});

module.exports = router;
