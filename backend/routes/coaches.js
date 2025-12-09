const express = require('express');
const router = express.Router();
const Coach = require('../models/Coach');

router.get('/', async (req, res) => {
  const coaches = await Coach.find();
  res.json(coaches);
});

module.exports = router;
