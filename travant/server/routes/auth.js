const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const twilio = require('twilio');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'travant_secret_2024';
const genToken = (id) => jwt.sign({ id }, JWT_SECRET, { expiresIn: '7d' });
const genOTP = () => Math.floor(100000 + Math.random() * 900000).toString();
const hasTwilioConfig = !!(
  process.env.TWILIO_ACCOUNT_SID &&
  process.env.TWILIO_AUTH_TOKEN &&
  process.env.TWILIO_PHONE
);

const toSmsNumber = (phone) => {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  if (String(phone || '').startsWith('+')) return phone;
  return `+${digits}`;
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, phone, password } = req.body;
    if (!email && !phone) return res.status(400).json({ message: 'Email or phone required' });
    if (!password) return res.status(400).json({ message: 'Password required' });

    let existingUser = null;
if (email) {
  const emailExists = await User.findOne({ email });
  if (emailExists) {
    return res.status(400).json({
      message: "Email already registered"
    });
  }
}

if (phone) {
  const phoneExists = await User.findOne({ phone });
  if (phoneExists) {
    return res.status(400).json({
      message: "Phone already registered"
    });
  }
}

    const user = await User.create({ email, phone, password, firstName: '', lastName: '' });
    res.status(201).json({ token: genToken(user._id), user: { id: user._id, email, phone, profileComplete: false } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, phone, password } = req.body;
    if (!email && !phone) return res.status(400).json({ message: 'Email or phone required' });

    const user = await User.findOne({ $or: [{ email }, { phone }] });
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (!user.password) return res.status(400).json({ message: 'This account does not have password login enabled' });

    const match = await user.comparePassword(password);
    if (!match) return res.status(400).json({ message: 'Invalid password' });

    res.json({ token: genToken(user._id), user: { id: user._id, email: user.email, phone: user.phone, firstName: user.firstName, lastName: user.lastName, profileComplete: user.profileComplete } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/send-otp  (mock - in production connect Twilio)
router.post('/send-otp', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ message: 'Phone required' });

    const otp = genOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    let user = await User.findOne({ phone });
    if (!user) {
      user = new User({ phone });
    }

    user.otp = { code: otp, expiresAt };
    await user.save();

    if (hasTwilioConfig) {
      const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
      await client.messages.create({
        body: `Your Travant OTP is ${otp}. It expires in 10 minutes.`,
        from: process.env.TWILIO_PHONE,
        to: toSmsNumber(phone),
      });
      return res.json({ message: 'OTP sent to your phone' });
    }

    // Development fallback when SMS is not configured.
    console.log(`OTP for ${phone}: ${otp}`);
    res.json({
      message: 'OTP generated. Twilio is not configured, so the OTP is shown for development.',
      devOtp: otp,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const user = await User.findOne({ phone });
    if (!user || !user.otp) return res.status(400).json({ message: 'No OTP found' });
    if (user.otp.code !== otp) return res.status(400).json({ message: 'Invalid OTP' });
    if (new Date() > user.otp.expiresAt) return res.status(400).json({ message: 'OTP expired' });

    user.otp = undefined;
    await user.save();
    res.json({ token: genToken(user._id), user: { id: user._id, phone: user.phone, profileComplete: user.profileComplete } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
