const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// GET /api/user/me
router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
});

// PUT /api/user/profile  - complete profile after signup
router.put('/profile', auth, async (req, res) => {
  try {
    const { firstName, lastName, dob, city, address, coordinates } = req.body;
    const user = await User.findById(req.user._id);
    if (firstName) user.firstName = firstName;
    if (lastName)  user.lastName  = lastName;
    if (dob)       user.dob       = dob;
    if (city)      user.location.city    = city;
    if (address)   user.location.address = address;
    if (coordinates) user.location.coordinates = coordinates;
    user.profileComplete = !!(user.firstName && user.lastName && user.dob);
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
