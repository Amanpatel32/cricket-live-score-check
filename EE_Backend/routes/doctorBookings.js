const express = require('express');
const router = express.Router();

// Sample GET endpoint for doctor bookings
router.get('/', (req, res) => {
  res.json({ message: 'List of doctor bookings' });
});

// Sample POST endpoint for doctor bookings
router.post('/', (req, res) => {
  // Here you would handle doctor booking creation
  res.json({ message: 'Doctor booking created', data: req.body });
});

module.exports = router;
