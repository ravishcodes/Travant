const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  owner:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type:        { type: String, enum: ['publish', 'request'], required: true },
  from: {
    city:        { type: String, required: true },
    address:     { type: String },
    coordinates: { type: [Number] },
  },
  to: {
    city:        { type: String, required: true },
    address:     { type: String },
    coordinates: { type: [Number] },
  },
  departureDate:  { type: Date, required: true },
  seats:          { type: Number, default: 1 },
  spaceKg:        { type: Number },
  goodsKg:        { type: Number },
  status:         { type: String, enum: ['active', 'full', 'completed', 'cancelled'], default: 'active' },
  bookings: [{
    consumer:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    goodsKg:      { type: Number },
    status:       { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    bookedAt:     { type: Date, default: Date.now },
  }],
  vehicleType:    { type: String, default: 'Truck' },
  notes:          { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Ride', rideSchema);
