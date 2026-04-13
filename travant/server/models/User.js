const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  firstName:   { type: String, default: "", trim: true },
  lastName:    { type: String, default: "", trim: true },
  email:       { type: String, unique: true, sparse: true, lowercase: true, trim: true ,default: undefined},
  phone:       { type: String, unique: true, sparse: true, trim: true, default: undefined },
  password:    { type: String, minlength: 6 },
  dob:         { type: Date },
  role:        { type: String, enum: ['sender', 'owner', 'shipper'], default: 'sender' },
  location: {
    type:        { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
    address:     { type: String, default: '' },
    city:        { type: String, default: '' },
  },
  profileComplete: { type: Boolean, default: false },
  otp:         { code: String, expiresAt: Date },
  createdAt:   { type: Date, default: Date.now }
}, { timestamps: true });

userSchema.index({ location: '2dsphere' });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', userSchema);
