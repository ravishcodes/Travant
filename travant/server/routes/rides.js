const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Ride = require('../models/Ride');
const User = require('../models/User');
const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, html) => {
  if (!process.env.EMAIL_USER) return;
  const t = nodemailer.createTransporter({ host: process.env.EMAIL_HOST, port: 587, auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS } });
  await t.sendMail({ from: process.env.EMAIL_USER, to, subject, html });
};

// POST /api/rides  - publish a ride
router.post('/', auth, async (req, res) => {
  try {
    const ride = await Ride.create({ ...req.body, owner: req.user._id });
    res.status(201).json(ride);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/rides/search?from=Delhi&to=Jaipur&date=2024-01-15
router.get('/search', auth, async (req, res) => {
  try {
    const { from, to, date } = req.query;
    const query = { type: 'publish', status: 'active' };
    if (from) query['from.city'] = new RegExp(from, 'i');
    if (to)   query['to.city']   = new RegExp(to, 'i');
    if (date) {
      const start = new Date(date);
      if (!Number.isNaN(start.getTime())) {
        const end = new Date(start);
        end.setDate(end.getDate() + 1);
        query.departureDate = { $gte: start, $lt: end };
      }
    }
    const rides = await Ride.find(query).populate('owner', 'firstName lastName phone email').sort({ departureDate: 1 });
    res.json(rides);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/rides/my  - my published or booked rides
router.get('/my', auth, async (req, res) => {
  try {
    const published = await Ride.find({ owner: req.user._id }).populate('bookings.consumer', 'firstName lastName phone email');
    const booked    = await Ride.find({ 'bookings.consumer': req.user._id })
      .populate('owner', 'firstName lastName phone email')
      .populate('bookings.consumer', 'firstName lastName phone email');
    res.json({ published, booked });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/rides/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id).populate('owner', 'firstName lastName phone email location');
    if (!ride) return res.status(404).json({ message: 'Ride not found' });
    res.json(ride);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/rides/:id/book  - consumer books a ride
router.post('/:id/book', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id).populate('owner', 'firstName lastName email phone');
    if (!ride) return res.status(404).json({ message: 'Ride not found' });

    const already = ride.bookings.find(b => b.consumer?.toString() === req.user._id.toString());
    if (already) return res.status(400).json({ message: 'Already booked' });

    ride.bookings.push({ consumer: req.user._id, goodsKg: req.body.goodsKg || 0, status: 'pending' });
    await ride.save();

    // Notify owner by email
    if (ride.owner.email) {
      await sendEmail(ride.owner.email, 'New Booking Request - Travant',
        `<h2>Hi ${ride.owner.firstName},</h2><p>${req.user.firstName} ${req.user.lastName} wants to book space on your ride from <b>${ride.from.city}</b> to <b>${ride.to.city}</b>.</p><p>Please login to Travant to approve or reject.</p>`
      );
    }
    res.json({ message: 'Booking request sent. Waiting for owner approval.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/rides/:id/booking/:bookingId  - owner approves/rejects
router.put('/:id/booking/:bookingId', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride || ride.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });

    const booking = ride.bookings.id(req.params.bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = req.body.status;
    await ride.save();

    const consumer = await User.findById(booking.consumer);
    if (consumer?.email && req.body.status === 'approved') {
      await sendEmail(consumer.email, 'Ride Confirmed - Travant',
        `<h2>Great news, ${consumer.firstName}!</h2><p>Your ride from <b>${ride.from.city}</b> to <b>${ride.to.city}</b> has been <b style="color:#33B668">confirmed</b> by the truck owner.</p><p>Departure: ${new Date(ride.departureDate).toLocaleString()}</p>`
      );
    }
    res.json({ message: `Booking ${req.body.status}`, ride });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
